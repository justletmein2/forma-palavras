import { loadDict, dictReady, loadVerbos, verbosReady, lookup, pontos, gerarGrade, resolver, exibir, raridade, semAcento, caminhoDe, ehPalavrao } from './dict.js';
import { TROFEUS, GRAUS, trofeu, conferir, contar } from './trofeus.js';
import { significado, paginaWiki } from './significado.js';
import { criarTabuleiro } from './board.js';
import { avatarSVG, comemoracaoHTML, textoFrase, CATALOGO, PARTES, GRUPOS, EXPRESSOES, partesDe, normalizar, rotuloCor, CONQUISTAS, lookPadrao, liberado, nivelDe, faixaNivel, itensNovos } from './avatar.js';
import { montarRecap, passoEm } from './recap.js';
import * as som from './audio.js';
import * as net from './net.js';
import { criarEfeitos, PODERES, TIPOS } from './efeitos.js';

const $ = id => document.getElementById(id);
const DURACAO = Number(new URLSearchParams(location.search).get('tempo')) || 180;
const GRACA_RECAP = 2500; // espera as últimas palavras chegarem antes de recapitular

// ---------- estado da partida ----------
const S = {
  modo: null,            // 'solo' | 'online'
  code: null, meta: null, players: {}, sairSala: null,
  round: -1, grid: '', startAt: 0, dur: DURACAO, family: false, semVerbos: false, minLetras: 0, semDicas: false,
  achadas: new Map(),    // plain -> pontos base
  score: 0, fase: 'inicio', // inicio | sala | contagem | jogando | espera | recap | fim
  ultimaContagem: null,
  recap: null, recapIni: 0, ctlSolo: {}, passoAtual: -1, ganhos: null,
};
const agora = () => (S.modo === 'online' ? net.agora() : Date.now());

// ---------- utilidades de tela ----------
function mostrar(id) {
  document.querySelectorAll('.tela').forEach(t => t.classList.toggle('ativa', t.id === id));
  window.scrollTo(0, 0);
}
let toastT;
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2400);
}
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function erroInicio(msg) { $('erroInicio').textContent = msg || ''; }

async function garantirDicionario() {
  if (dictReady()) return;
  $('carregando').hidden = false;
  try { await loadDict(); } finally { $('carregando').hidden = true; }
}

function confete(qtd = 120) {
  const el = $('confete'), cores = ['#ff5fa2', '#ffd23f', '#2fd47a', '#36b6ff', '#8f6bff', '#ff9f43'];
  for (let i = 0; i < qtd; i++) {
    const c = document.createElement('i');
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = cores[i % cores.length];
    c.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
    c.style.setProperty('--r', (Math.random() * 900 - 450) + 'deg');
    c.style.animationDuration = (2.2 + Math.random() * 2.2) + 's';
    c.style.animationDelay = (Math.random() * 0.8) + 's';
    el.appendChild(c);
    setTimeout(() => c.remove(), 5500);
  }
}

// ---------- som ----------
function atualizarBotoesSom() {
  $('btnMusica').classList.toggle('off', !som.isMusicOn());
  $('btnEfeitos').classList.toggle('off', !som.isSfxOn());
}
$('btnMusica').onclick = () => { som.unlockAudio(); som.setMusic(!som.isMusicOn()); som.startMusic(); atualizarBotoesSom(); };
$('btnEfeitos').onclick = () => { som.unlockAudio(); som.setSfx(!som.isSfxOn()); atualizarBotoesSom(); };
atualizarBotoesSom();
document.addEventListener('pointerdown', () => { som.unlockAudio(); som.startMusic(); }, { once: true });

// =====================================================================
// PERFIL (gamertag + boneco + XP)
// =====================================================================
const PK = 'cp_perfil2';
// no modo de teste local cada aba é uma pessoa diferente
const PS = net.modoLocal() ? sessionStorage : localStorage;
let P = { tag: '', look: lookPadrao(), xp: 0, games: 0, wins: 0, ach: {}, pagas: [] };
try { P = { ...P, ...JSON.parse(PS.getItem(PK) || '{}') }; } catch {}
const nivel = () => nivelDe(P.xp || 0);
function guardarLocal() { try { PS.setItem(PK, JSON.stringify(P)); } catch {} }
async function guardar() {
  guardarLocal();
  if (net.conectado()) await net.salvarPerfil({ tag: P.tag, look: P.look, xp: P.xp, games: P.games, wins: P.wins, ach: P.ach, pagas: P.pagas.slice(-30) }).catch(() => {});
}
const TAG_OK = /^[\p{L}\p{N}_]{3,14}$/u;

async function sincronizarPerfil() {
  if (!net.onlineDisponivel()) { desenharInicio(); return; }
  try {
    await net.conectar();
    const remoto = await net.lerPerfil();
    if (remoto && remoto.tag) {
      // fica com o que tiver mais progresso
      const local = P;
      P = { ...local, ...remoto, ach: { ...(local.ach || {}), ...(remoto.ach || {}) }, pagas: remoto.pagas || [] };
      if ((local.xp || 0) > (remoto.xp || 0) && !local.tag) P.xp = local.xp;
      guardarLocal();
    } else if (P.tag) {
      // perfil só neste aparelho: sobe pro servidor
      if (!(await net.reservarTag(P.tag))) { P.tag = ''; guardarLocal(); toast('Seu gamertag já tem dono, escolha outro 🙂'); }
      else await guardar();
    }
  } catch (e) {
    console.warn(e);
    $('contaLinha').textContent = '⚠️ Sem conexão com o servidor agora.';
  }
  if (P.tag && conferir(P, nivel()).length) guardar(); // troféus de quem já jogava antes deles existirem
  desenharInicio();
}

// ---------- tema claro/escuro ----------
function aplicarTema(t) {
  document.documentElement.dataset.tema = t;
  $('btnTema').textContent = t === 'escuro' ? '☀️' : '🌙';
  $('btnTema').setAttribute('aria-label', t === 'escuro' ? 'Tema claro' : 'Tema escuro');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'escuro' ? '#1b1636' : '#6c5ce7');
}
let tema = 'claro';
try { tema = localStorage.getItem('cp_tema') || 'claro'; } catch {}
aplicarTema(tema);
$('btnTema').onclick = () => {
  tema = tema === 'escuro' ? 'claro' : 'escuro';
  try { localStorage.setItem('cp_tema', tema); } catch {}
  aplicarTema(tema); som.sfx('tile', 4);
};

function desenharInicio() {
  const fixa = salaFixaSalva();
  $('btnSalaFixa').hidden = !fixa;
  if (fixa) $('btnSalaFixa').textContent = `💜 Entrar na sala ${fixa}`;
  const temTag = !!P.tag;
  $('perfilResumo').hidden = !temTag;
  $('criarTag').hidden = temTag;
  if (temTag) {
    $('btnEditar').innerHTML = avatarSVG(P.look, 84);
    $('tagResumo').textContent = P.tag;
    const f = faixaNivel(P.xp || 0);
    $('nivelResumo').textContent = 'Nv ' + f.n;
    $('xpBarra').style.width = Math.round(f.frac * 100) + '%';
    $('btnTrofeus').innerHTML = `🏆 ${contar(P)}/${TROFEUS.length}`;
  }
  const conta = $('contaLinha');
  if (!net.onlineDisponivel()) conta.textContent = 'Seu progresso fica salvo neste aparelho.';
  else if (net.modoLocal()) conta.textContent = '🧪 Modo de teste local';
  else if (net.conectado()) {
    const c = net.conta();
    conta.innerHTML = c.logado
      ? `✅ Progresso salvo ${c.tipo === 'google' ? 'na conta Google' : 'no e-mail'} <b>${esc(c.email || '')}</b> <button id="btnSair" class="mini">Sair</button>`
      : `<span>${faixaNivel(P.xp || 0).n >= 2 ? `⚠️ Você já está no <b>nível ${faixaNivel(P.xp || 0).n}</b>! Salve pra não perder seu boneco e o que desbloqueou:` : 'Salve seu progresso pra não perder o boneco se trocar de celular:'}</span>
         <button id="btnGoogle" class="botao-google"><b style="color:#4285f4">G</b> Google</button>
         <button id="btnEmail" class="botao-google">✉️ E-mail</button>`;
    const bg = $('btnGoogle'), be = $('btnEmail'), bs = $('btnSair');
    if (bg) bg.onclick = entrarGoogle;
    if (be) be.onclick = () => { $('formEmail').hidden = false; $('erroEmail').textContent = ''; $('emailLogin').focus(); };
    if (bs) bs.onclick = async () => { await net.sair(); P = { tag: '', look: lookPadrao(), xp: 0, games: 0, wins: 0, ach: {}, pagas: [] }; guardarLocal(); desenharInicio(); };
    if (c.logado) $('formEmail').hidden = true;
    conta.classList.toggle('alerta', !c.logado && faixaNivel(P.xp || 0).n >= 2);
  }
}
// Lembrete no fim da partida pra quem ainda não salvou o progresso numa conta
const precisaSalvar = () => net.onlineDisponivel() && !net.modoLocal() && net.conectado() && !net.conta().logado;

// Depois de entrar numa conta: usa o perfil dela, ou guarda nela o progresso atual
async function depoisDeEntrar(onde) {
  const remoto = await net.lerPerfil();
  if (remoto && remoto.tag) { P = { ...P, ...remoto }; guardarLocal(); toast('Bem-vindo de volta, ' + P.tag + '!'); }
  else { if (P.tag) await net.reservarTag(P.tag); await guardar(); toast('Pronto! Seu progresso fica salvo ' + onde); }
}

// O Google bloqueia login dentro de navegadores embutidos (WhatsApp, Instagram, Facebook...)
const UA = navigator.userAgent || '';
const IOS = /iPhone|iPad|iPod/i.test(UA);
const EMBUTIDO = !navigator.standalone && (/FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|LinkedInApp|Snapchat|TikTok|musical_ly|Telegram|; wv\)|GSA\//i.test(UA)
  || (IOS && !/Safari\//.test(UA) && !/CriOS|FxiOS|EdgiOS/.test(UA)));
function avisoNavegador() {
  const url = location.href;
  $('avisoNavTitulo').textContent = 'Abra no navegador 🌐';
  $('btnCopiarLink').hidden = $('btnUsarEmail').hidden = $('avisoNavOu').hidden = false;
  $('avisoNavTxt').innerHTML = IOS
    ? 'O Google não deixa entrar por dentro deste app. Toque em <b>•••</b> ou no ícone de compartilhar e escolha <b>Abrir no Safari</b>. Depois é só entrar com Google lá.'
    : 'O Google não deixa entrar por dentro deste app. Abra o jogo no Chrome e entre com Google lá.';
  $('btnAbrirChrome').hidden = IOS;
  $('btnAbrirChrome').onclick = () => { location.href = `intent://${location.host}${location.pathname}${location.search}#Intent;scheme=https;package=com.android.chrome;end`; };
  $('btnCopiarLink').onclick = async () => {
    try { await navigator.clipboard.writeText(url); toast('Link copiado! Cole no navegador 👍'); }
    catch { toast(url); }
  };
  $('btnUsarEmail').onclick = () => { $('avisoNav').hidden = true; $('formEmail').hidden = false; $('emailLogin').focus(); };
  $('avisoNav').hidden = false;
}
$('btnFecharAviso').onclick = () => { $('avisoNav').hidden = true; };

// ---------- virar "app" no celular (ícone na tela inicial, tela cheia, treino sem internet) ----------
const INSTALADO = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
let pedidoInstalar = null;
if ('serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); pedidoInstalar = e; $('btnInstalar').hidden = false; });
addEventListener('appinstalled', () => { pedidoInstalar = null; $('btnInstalar').hidden = true; toast('Instalado! Procure o ícone na tela do celular 🎉'); });
// No iPhone não existe o pedido automático: mostramos o passo a passo (só no Safari)
if (IOS && !INSTALADO && !EMBUTIDO) $('btnInstalar').hidden = false;
$('btnInstalar').onclick = async () => {
  if (pedidoInstalar) { pedidoInstalar.prompt(); await pedidoInstalar.userChoice.catch(() => {}); pedidoInstalar = null; $('btnInstalar').hidden = true; return; }
  $('avisoNavTitulo').textContent = 'Instalar no iPhone 📲';
  $('avisoNavTxt').innerHTML = 'Toque no ícone de <b>compartilhar</b> (o quadrado com a setinha pra cima ⬆️) e escolha <b>Adicionar à Tela de Início</b>. Pronto: o jogo vira um ícone e abre em tela cheia!';
  $('btnAbrirChrome').hidden = $('btnCopiarLink').hidden = $('btnUsarEmail').hidden = $('avisoNavOu').hidden = true;
  $('avisoNav').hidden = false;
};

async function entrarGoogle() {
  if (EMBUTIDO) { avisoNavegador(); return; }
  try { await net.loginGoogle(); await depoisDeEntrar('na conta Google'); }
  catch (e) {
    if (['auth/popup-blocked', 'auth/operation-not-supported-in-this-environment', 'auth/web-storage-unsupported'].includes(e.code)) avisoNavegador();
    else if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') toast('Não deu pra entrar: ' + (e.message || e));
  }
  desenharInicio();
}

// ---------- login com e-mail ----------
function erroDeLogin(e) {
  const c = e && e.code;
  if (c === 'auth/email-already-in-use') return 'Esse e-mail já tem conta. Toque em "Já tenho conta".';
  if (c === 'auth/invalid-email') return 'Esse e-mail não parece certo.';
  if (c === 'auth/weak-password' || c === 'auth/missing-password') return 'A senha precisa de pelo menos 6 caracteres.';
  if (c === 'auth/invalid-credential' || c === 'auth/wrong-password' || c === 'auth/user-not-found' || c === 'auth/invalid-login-credentials')
    return 'E-mail ou senha errados. Se ainda não tem conta, toque em "Criar conta".';
  if (c === 'auth/too-many-requests') return 'Muitas tentativas. Espere alguns minutos e tente de novo.';
  if (c === 'auth/operation-not-allowed') return 'Login por e-mail ainda não foi ligado no Firebase.';
  if (c === 'auth/network-request-failed') return 'Sem internet agora. Tente de novo.';
  return 'Não deu certo: ' + ((e && e.message) || e);
}
async function loginEmail(criar) {
  const email = $('emailLogin').value.trim(), senha = $('senhaLogin').value;
  if (!email || !senha) { $('erroEmail').textContent = 'Preencha o e-mail e a senha.'; return; }
  const bs = [$('btnCriarConta'), $('btnJaTenho')]; bs.forEach(b => b.disabled = true);
  try {
    if (criar) await net.criarContaEmail(email, senha); else await net.entrarEmail(email, senha);
    await depoisDeEntrar('no seu e-mail');
    $('senhaLogin').value = ''; $('formEmail').hidden = true;
  } catch (e) { $('erroEmail').textContent = erroDeLogin(e); }
  bs.forEach(b => b.disabled = false);
  desenharInicio();
}
$('btnCriarConta').onclick = () => loginEmail(true);
$('btnJaTenho').onclick = () => loginEmail(false);
$('btnCancelarEmail').onclick = () => { $('formEmail').hidden = true; };
$('btnEsqueci').onclick = async () => {
  const email = $('emailLogin').value.trim();
  if (!email) { $('erroEmail').textContent = 'Escreva seu e-mail primeiro.'; return; }
  try { await net.esqueciSenha(email); $('erroEmail').textContent = '📩 Se esse e-mail tiver conta, chega um link pra criar uma senha nova.'; }
  catch (e) { $('erroEmail').textContent = erroDeLogin(e); }
};

async function definirTag(tag, antiga) {
  tag = (tag || '').trim();
  if (!TAG_OK.test(tag)) return 'Use de 3 a 14 letras, números ou _ (sem espaço)';
  if (net.onlineDisponivel()) {
    let ok = true;
    try { await net.conectar(); } catch { ok = false; } // sem internet: guarda aqui e confere quando voltar
    if (ok && !(await net.reservarTag(tag, antiga))) return 'Esse gamertag já tem dono 😬 Tenta outro';
  }
  P.tag = tag;
  return null;
}

$('btnSalvarTag').onclick = async () => {
  const b = $('btnSalvarTag'); b.disabled = true;
  const erro = await definirTag($('nome').value);
  b.disabled = false;
  if (erro) { erroInicio(erro); return; }
  erroInicio(); await guardar(); desenharInicio();
  som.sfx('good', 2);
  abrirEditor(); // já leva pra montar o boneco
};

// ---------- editor do boneco ----------
let rascunho = null, abaAtual = 'tipo';
function abrirEditor() {
  rascunho = { tipo: 'pessoa', comemora: 'pulinho', frase: 'ganhei', plumagem: 'sanhaco', pelagem: 'laranja', orelhas: 'medias', corAlien: 'verde', modeloAlien: 'antenas', corRobo: 'prata', modeloRobo: 'quadrado', ...normalizar(P.look) };
  $('tagEdit').value = P.tag;
  const f = faixaNivel(P.xp || 0);
  $('nivelEditor').textContent = 'Nv ' + f.n;
  $('xpBarraEd').style.width = Math.round(f.frac * 100) + '%';
  $('xpTexto').textContent = `${P.xp || 0} XP · faltam ${f.fim - (P.xp || 0)} pro nível ${f.n + 1}`;
  $('erroPerfil').textContent = '';
  desenharEditor();
  mostrar('telaPerfil');
}
let grupoAtual = 'corpo', caretaEd = 0;
function desenharEditor() {
  const festa = abaAtual === 'comemora' || abaAtual === 'frase';
  $('previaGrande').innerHTML = festa ? comemoracaoHTML(rascunho, 96) : avatarSVG(rascunho, 110, { expr: EXPRESSOES[caretaEd] });
  $('previaGrande').classList.toggle('festa', festa);
  // abas = grupos (Personagem, Cabeça, Roupa, Festa); a fileira de baixo = as partes do grupo
  const visiveis = partesDe(rascunho), bicho = rascunho.tipo !== 'pessoa';
  const nome = k => (bicho && k === 'corRoupa') ? rotuloCor(rascunho.tipo) : (PARTES.find(([x]) => x === k) || [k, k])[1];
  const grupos = GRUPOS.map(([g, n, ps]) => [g, n, ps.filter(k => visiveis.includes(k) && CATALOGO[k])]).filter(([, , ps]) => ps.length);
  if (!grupos.some(([g]) => g === grupoAtual)) grupoAtual = 'corpo';
  const ps = grupos.find(([g]) => g === grupoAtual)[2];
  if (!ps.includes(abaAtual)) abaAtual = ps[0];
  $('abasPartes').innerHTML = grupos.map(([g, n]) => `<button class="aba ${g === grupoAtual ? 'on' : ''}" data-g="${g}">${n}</button>`).join('');
  $('subPartes').innerHTML = ps.length > 1 ? ps.map(k => `<button class="aba ${k === abaAtual ? 'on' : ''}" data-k="${k}">${nome(k)}</button>`).join('') : '';
  const n = nivel();
  $('itensParte').innerHTML = CATALOGO[abaAtual].map(it => {
    const ok = liberado(it, n, P.ach);
    const req = it.ach ? (it.ach.startsWith('j_') ? '🎮 Jogando' : '🏆 Troféu') : `Nível ${it.lvl}`;
    return `<button class="item ${rascunho[abaAtual] === it.id ? 'on' : ''} ${ok ? '' : 'preso'}" data-id="${it.id}">
      ${ok ? '' : '<span class="cadeado">🔒</span>'}
      ${abaAtual === 'frase' ? `<span class="balao-item">${esc(it.nome)}</span>`
        : abaAtual === 'comemora' ? comemoracaoHTML({ ...rascunho, comemora: it.id }, 56, false)
        : avatarSVG({ ...rascunho, [abaAtual]: it.id }, 64)}
      ${abaAtual === 'frase' ? '' : `<span>${esc(it.nome)}</span>`}${ok ? '' : `<span class="req">${req}</span>`}
    </button>`;
  }).join('');
}
$('abasPartes').onclick = e => {
  const b = e.target.closest('.aba'); if (!b) return;
  grupoAtual = b.dataset.g; abaAtual = ''; desenharEditor(); som.sfx('tile', 2);
};
$('subPartes').onclick = e => {
  const b = e.target.closest('.aba'); if (!b) return;
  abaAtual = b.dataset.k; desenharEditor(); som.sfx('tile', 2);
  $('subPartes .on')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
};
// tocar no boneco grande mostra as caretas (pessoa, alien e robô)
$('previaGrande').onclick = () => {
  if (abaAtual === 'comemora' || abaAtual === 'frase') return;
  caretaEd = (caretaEd + 1) % EXPRESSOES.length; desenharEditor();
};
$('itensParte').onclick = e => {
  const b = e.target.closest('.item'); if (!b) return;
  const it = CATALOGO[abaAtual].find(x => x.id === b.dataset.id);
  if (!liberado(it, nivel(), P.ach)) {
    som.sfx('bad');
    toast(it.ach ? `🔒 ${it.nome}: ${trofeu(it.ach) ? `troféu “${trofeu(it.ach).nome}” (${trofeu(it.ach).desc.replace(/\.$/, '')})` : (CONQUISTAS[it.ach] || it.ach)}` : `🔒 ${it.nome}: chegue ao nível ${it.lvl}`);
    return;
  }
  // trocou de personagem: bichinho começa com lencinho, gente/alien/robô sem
  if (abaAtual === 'tipo' && it.id !== rascunho.tipo) {
    const bichoNovo = !['pessoa', 'alien', 'robo'].includes(it.id);
    if (bichoNovo && rascunho.pescoco === 'nada') rascunho.pescoco = 'lenco';
    if (!bichoNovo && rascunho.pescoco === 'lenco') rascunho.pescoco = 'nada';
  }
  rascunho[abaAtual] = it.id; caretaEd = 0; som.sfx('tile', 5); desenharEditor();
};
$('btnEditar').onclick = abrirEditor;
$('btnEditar2').onclick = abrirEditor;

// ---------- troféus ----------
function ganharTrofeus(extras) {
  const novos = conferir(P, nivel(), null, extras);
  if (!novos.length) return;
  guardar(); novos.forEach(mostrarTrofeu);
}
// aviso que desce do topo, um de cada vez (igual videogame)
const filaTrofeus = [];
function mostrarTrofeu(id) {
  filaTrofeus.push(id);
  if (filaTrofeus.length === 1) proximoTrofeu();
}
function proximoTrofeu() {
  const id = filaTrofeus[0]; if (!id) return;
  const t = trofeu(id), el = $('trofeuPop');
  el.className = 'trofeu-pop ' + t.grau;
  el.innerHTML = `<span class="tp-icone">${t.icone}</span><span class="tp-txt"><small>${t.grau === 'platina' ? 'Você platinou o jogo!' : 'Troféu de ' + GRAUS[t.grau].toLowerCase()}</small><b>${esc(t.nome)}</b></span>`;
  el.hidden = false;
  requestAnimationFrame(() => el.classList.add('show'));
  som.sfx(t.grau === 'platina' ? 'fanfarra' : 'trofeu');
  if (t.grau === 'platina') confete(160);
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => { el.hidden = true; filaTrofeus.shift(); proximoTrofeu(); }, 400); }, t.grau === 'platina' ? 4200 : filaTrofeus.length > 2 ? 1900 : 2800);
}
function abrirTrofeus() {
  const tem = contar(P);
  $('trofeusResumo').innerHTML = ['bronze', 'prata', 'ouro', 'platina'].map(g => {
    const ts = TROFEUS.filter(t => t.grau === g);
    return `<span class="tr-cont ${g}"><i></i>${ts.filter(t => P.ach && P.ach[t.id]).length}/${ts.length}</span>`;
  }).join('');
  $('trofeusBarra').style.width = Math.round(tem / TROFEUS.length * 100) + '%';
  $('trofeusPct').textContent = Math.round(tem / TROFEUS.length * 100) + '%';
  $('listaTrofeus').innerHTML = [...TROFEUS].reverse().map(t => {
    const ok = !!(P.ach && P.ach[t.id]);
    return `<li class="trofeu ${t.grau} ${ok ? 'ganho' : 'falta'}">
      <span class="tr-icone">${ok ? t.icone : '🔒'}</span>
      <div><b>${esc(t.nome)}</b><small>${esc(t.desc)}</small></div>
      <span class="tr-grau">${GRAUS[t.grau]}</span></li>`;
  }).join('');
  mostrar('telaTrofeus');
}
$('btnTrofeus').onclick = abrirTrofeus;

// ---------- significado das palavras (tela final) ----------
let pedidoSig = 0;
async function mostrarSignificado(plain) {
  const pal = exibir(plain), meu = ++pedidoSig, caixa = $('sigConteudo');
  $('sigPalavra').textContent = pal.toUpperCase();
  caixa.innerHTML = '<p class="sig-carregando">📖 Procurando no dicionário…</p>';
  $('sigLink').hidden = true;
  $('sigSheet').hidden = false;
  let r = null, falhou = false;
  try { r = await significado(pal, S.family); } catch { falhou = true; }
  if (meu !== pedidoSig) return;
  if (falhou) { caixa.innerHTML = `<p class="sig-vazio">${navigator.onLine === false ? '📡 Sem internet agora. Tente de novo quando voltar a conexão.' : '😕 Não consegui buscar agora. Tente de novo daqui a pouco.'}</p>`; return; }
  if (!r) { caixa.innerHTML = '<p class="sig-vazio">🤔 Não encontrei o significado dessa palavra.</p>'; return; }
  caixa.innerHTML = (r.nota ? `<p class="sig-nota">${esc(r.nota)}</p>` : '') + (r.base ? `<p class="sig-base">${esc(r.base)}</p>` : '') +
    r.secoes.map(sc => `<div class="sig-secao"><span class="sig-classe">${esc(sc.classe)}</span><ol>${sc.defs.map(d => `<li>${esc(d)}</li>`).join('')}</ol></div>`).join('');
  $('sigLink').href = r.pagina; $('sigLink').hidden = false;
}
$('telaFim').addEventListener('click', e => {
  const el = e.target.closest('.palavra[data-w]');
  if (el) { som.sfx('tile'); mostrarSignificado(el.dataset.w); }
});
$('telaFim').addEventListener('keydown', e => {
  const el = e.target.closest('.palavra[data-w]');
  if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); mostrarSignificado(el.dataset.w); }
});
const fecharSig = () => { pedidoSig++; $('sigSheet').hidden = true; };
$('btnFecharSig').onclick = fecharSig;
$('sigSheet').addEventListener('click', e => { if (e.target.id === 'sigSheet') fecharSig(); });
$('btnVoltarTrofeus').onclick = () => { desenharInicio(); mostrar('telaInicio'); };
$('btnVoltarPerfil').onclick = () => { mostrar('telaInicio'); };
// Tira chapéu, acessório, barba etc. e volta olhos/boca/roupa/fundo ao básico.
// O personagem e o "corpo" dele (pele, cabelo, cor do pelo, modelo do robô...) ficam.
$('btnTirarTudo').onclick = () => {
  Object.assign(rascunho, {
    chapeu: 'nada', acessorio: 'nada', barba: 'nada', olhos: 'normal', boca: 'sorriso', bochecha: 'nada', corChapeu: 'auto', corBarba: 'auto', corOlhos: 'preto',
    pescoco: ['pessoa', 'alien', 'robo'].includes(rascunho.tipo) ? 'nada' : 'lenco',
    roupa: 'camiseta', corRoupa: CATALOGO.corRoupa[0].id, fundo: CATALOGO.fundo[0].id,
  });
  desenharEditor(); som.sfx('whoosh');
  toast('🧹 Tudo tirado! Se não gostar, toque em "Voltar sem salvar"');
};
$('btnSalvarPerfil').onclick = async () => {
  const b = $('btnSalvarPerfil'); b.disabled = true;
  const nova = $('tagEdit').value.trim();
  if (nova !== P.tag) {
    const erro = await definirTag(nova, P.tag);
    if (erro) { $('erroPerfil').textContent = erro; b.disabled = false; return; }
  }
  P.look = { ...rascunho };
  await guardar();
  ganharTrofeus(['estilo']);
  b.disabled = false;
  som.sfx('good', 3);
  desenharInicio();
  mostrar('telaInicio');
};

// ---------- recompensas ----------
function darRecompensas(chave, pontosFinais, venceu, nJog, minhasPalavras, minhasExclusivas, extra = {}) {
  if (P.pagas.includes(chave)) return null;
  const antes = { nivel: nivel(), ach: { ...P.ach } };
  const ganho = pontosFinais + 10 + (venceu && nJog > 1 ? 25 : 0);
  P.xp = (P.xp || 0) + ganho;
  P.games = (P.games || 0) + 1;
  if (venceu && nJog > 1) P.wins = (P.wins || 0) + 1;
  const trofeus = conferir(P, nivel(), { ...extra, nJog, venceu, pontos: pontosFinais, palavras: minhasPalavras, exclusivas: minhasExclusivas, palavrao: ehPalavrao });
  P.pagas = [...P.pagas, chave].slice(-30);
  guardar();
  const depois = { nivel: nivel(), ach: P.ach };
  return { ganho, subiu: depois.nivel > antes.nivel, nivel: depois.nivel, novos: itensNovos(antes, depois), trofeus };
}

// =====================================================================
// INÍCIO / SALAS
// =====================================================================
$('codigo').oninput = () => { $('codigo').value = $('codigo').value.toUpperCase().replace(/[^A-Z]/g, ''); };
const params = new URLSearchParams(location.search);
if (params.get('sala')) $('codigo').value = params.get('sala').toUpperCase().slice(0, 4);
if (!net.onlineDisponivel()) { $('blocoOnline').hidden = true; $('avisoOffline').hidden = false; }

function precisaTag() {
  if (P.tag) { erroInicio(); return false; }
  erroInicio('Crie seu gamertag primeiro 😉'); $('nome').focus(); return true;
}
const meuPublico = () => ({ name: P.tag, look: P.look, lvl: nivel() });

$('btnSolo').onclick = async () => {
  if (precisaTag()) return;
  S.modo = 'solo'; S.family = false; S.semVerbos = false; S.minLetras = 0; S.semDicas = false; S.players = {};
  await garantirDicionario();
  novaRodadaSolo();
};
$('btnCriar').onclick = async () => {
  if (precisaTag()) return;
  const b = $('btnCriar'); b.disabled = true;
  try { await net.conectar(); await entrarNaSala(await net.criarSala()); }
  catch (e) { erroInicio('Não deu pra criar a sala: ' + (e.message || e)); }
  b.disabled = false;
};
$('btnEntrar').onclick = async () => {
  if (precisaTag()) return;
  const code = $('codigo').value.trim().toUpperCase();
  if (code.length !== 4) { erroInicio('O código tem 4 letras'); return; }
  const b = $('btnEntrar'); b.disabled = true;
  try {
    await net.conectar();
    if (net.SALAS_FIXAS.includes(code)) { await net.abrirSalaFixa(code); await entrarNaSala(code); }
    else if (!(await net.salaExiste(code))) erroInicio('Não achei essa sala 🤔');
    else await entrarNaSala(code);
  } catch (e) { erroInicio('Não deu pra entrar: ' + (e.message || e)); }
  b.disabled = false;
};

// atalho da sala fixa: aparece no início depois que você entra nela uma vez neste aparelho
function salaFixaSalva() { try { return localStorage.getItem('cp_salaFixa'); } catch { return null; } }
$('btnSalaFixa').onclick = async () => {
  if (precisaTag()) return;
  const code = salaFixaSalva() || 'CALU', b = $('btnSalaFixa'); b.disabled = true;
  try { await net.conectar(); await net.abrirSalaFixa(code); await entrarNaSala(code); }
  catch (e) { erroInicio('Não deu pra entrar: ' + (e.message || e)); }
  b.disabled = false;
};

async function entrarNaSala(code) {
  S.modo = 'online'; S.code = code; S.round = -1; S.fase = 'sala';
  try { sessionStorage.setItem('cp_sala', code); } catch {}
  if (net.SALAS_FIXAS.includes(code)) try { localStorage.setItem('cp_salaFixa', code); } catch {}
  const q = new URLSearchParams(location.search); q.set('sala', code);
  history.replaceState(null, '', '?' + q);
  $('codigoSala').textContent = code;
  mostrar('telaSala');
  S.sairSala = await net.entrar(code, meuPublico(), aoMudarSala);
  som.sfx('join');
  loadDict().catch(() => {});
}

function voltarAoInicio() {
  fx.limpar(); fecharEscolha();
  try { sessionStorage.removeItem('cp_sala'); } catch {}
  if (S.sairSala) S.sairSala();
  Object.assign(S, { sairSala: null, modo: null, code: null, meta: null, players: {}, fase: 'inicio', round: -1, recap: null });
  tab.travar(true); som.setMusica('menu');
  const q = new URLSearchParams(location.search); q.delete('sala');
  history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
  desenharInicio();
  mostrar('telaInicio');
}
$('btnSairSala').onclick = voltarAoInicio;
$('btnSairFim').onclick = voltarAoInicio;
let sairArmado = 0;
$('btnSairJogo').onclick = () => {
  // confirmação dentro da página (sem janelinha do navegador)
  if (Date.now() - sairArmado < 2500) { voltarAoInicio(); return; }
  sairArmado = Date.now(); toast('Toque em "Sair" de novo pra sair da partida');
};

const souHost = () => S.modo !== 'online' || (S.meta && S.meta.host === net.meuId());
const jogadoresDaRodada = () => Object.entries(S.players).filter(([, p]) => p.round === S.round).map(([id, p]) => ({ id, ...p }));

let assumindo = false;
function verificarHost() {
  // Se quem criou a sala saiu, o jogador online mais antigo vira o anfitrião.
  const m = S.meta; if (!m || assumindo) return;
  const host = S.players[m.host];
  if (host && host.online) return;
  const online = Object.entries(S.players).filter(([, p]) => p.online).sort((a, b) => (a[1].joined || 0) - (b[1].joined || 0));
  if (online.length && online[0][0] === net.meuId()) {
    assumindo = true;
    net.atualizarMeta(S.code, { host: net.meuId() }).catch(() => {}).finally(() => { assumindo = false; });
  }
}

let qtdAntes = 0;
function aoMudarSala(estado) {
  S.meta = estado.meta; S.players = estado.players;
  if (!S.meta) return;
  verificarHost();
  const m = S.meta;
  if (m.status === 'playing' && m.round !== S.round) {
    if (net.agora() < m.startAt + m.dur * 1000 - 3000) { iniciarRodada(m); return; }
    S.round = m.round; // chegou com a partida no fim: espera a próxima
  }
  if (m.status === 'lobby' && S.fase !== 'sala') { S.fase = 'sala'; mostrar('telaSala'); }
  if (S.fase === 'sala') desenharSala();
  if (S.fase === 'jogando' || S.fase === 'contagem') { desenharPlacarVivo(); verPoder(); verAtaques(); }
  if (S.fase === 'recap' || S.fase === 'fim') verReacoes();
  if (S.fase === 'fim') desenharFim();
}

function desenharSala() {
  const fixa = net.SALAS_FIXAS.includes(S.code);
  const lista = Object.entries(S.players).filter(([id, p]) => !fixa || p.online || id === net.meuId()).sort((a, b) => (a[1].joined || 0) - (b[1].joined || 0));
  $('listaJog').innerHTML = lista.map(([id, p]) => `
    <li class="${p.online ? '' : 'fora'}">
      ${avatarSVG(p.look, 44)}<span class="nome-jog">${esc(p.name)}</span><small class="nv">Nv ${p.lvl || 1}</small>
      ${id === S.meta.host ? '<span class="tag">👑 anfitrião</span>' : id === net.meuId() ? '<span class="tag">você</span>' : ''}
    </li>`).join('');
  const on = lista.filter(([, p]) => p.online).length;
  $('qtdJog').textContent = `(${on})`;
  if (on > qtdAntes && qtdAntes) som.sfx('join');
  qtdAntes = on;
  const host = souHost();
  $('chkFamilia').checked = !!S.meta.family;
  $('chkFamilia').disabled = !host;
  $('btnComecar').hidden = !host;
  $('esperando').hidden = host;
  $('chkAtrapalhar').checked = !!S.meta.atrapalhar;
  $('chkAtrapalhar').disabled = !host;
  $('chkSemVerbos').checked = !!S.meta.semVerbos;
  const minL = minLetrasDe(S.meta);
  $('chkMin5').checked = minL > 0;
  $('reguaMin').hidden = !minL;
  if (document.activeElement !== $('rangeMin')) $('rangeMin').value = minL || 5;
  $('rangeMin').disabled = !host;
  $('txtMin').textContent = textoMin(minL || 5);
  $('chkDicas').checked = !S.meta.semDicas;
  $('chkDicas').disabled = !host;
  $('chkMin5').disabled = !host;
  $('chkSemVerbos').disabled = !host;
  if (S.meta.semVerbos) loadVerbos().catch(() => {}); // já vai baixando a lista enquanto espera
  $('opcoesHost').hidden = !host && !S.meta.family && !S.meta.atrapalhar && !S.meta.semVerbos && !minL && !S.meta.semDicas;
}
$('chkFamilia').onchange = () => { if (souHost()) net.atualizarMeta(S.code, { family: $('chkFamilia').checked }); };
$('chkAtrapalhar').onchange = () => { if (souHost()) net.atualizarMeta(S.code, { atrapalhar: $('chkAtrapalhar').checked }); };
$('chkSemVerbos').onchange = () => { if (souHost()) net.atualizarMeta(S.code, { semVerbos: $('chkSemVerbos').checked }); };
$('chkMin5').onchange = () => { if (souHost()) net.atualizarMeta(S.code, { min5: null, minLetras: $('chkMin5').checked ? +$('rangeMin').value || 5 : 0 }); };
$('rangeMin').oninput = () => { $('txtMin').textContent = textoMin(+$('rangeMin').value); };
$('rangeMin').onchange = () => { if (souHost()) net.atualizarMeta(S.code, { min5: null, minLetras: +$('rangeMin').value }); };
$('chkDicas').onchange = () => { if (souHost()) net.atualizarMeta(S.code, { semDicas: !$('chkDicas').checked }); };

$('btnCompartilhar').onclick = async () => {
  const url = location.origin + location.pathname + '?sala=' + S.code;
  const texto = `Bora jogar Forma Palavras! Sala ${S.code}`;
  try {
    if (!navigator.share) throw new Error('sem share');
    await navigator.share({ title: 'Forma Palavras', text: texto, url });
  } catch (e) {
    if (e && e.name === 'AbortError') return; // a pessoa cancelou
    try { await navigator.clipboard.writeText(url); toast('Link copiado! Manda pra galera 📲'); }
    catch { toast('Mande este link: ' + url); }
  }
};

async function comecarOnline() {
  if (!souHost()) return;
  await garantirDicionario();
  await net.atualizarMeta(S.code, {
    status: 'playing', grid: gerarGrade(Date.now(), minLetrasDe(S.meta) || 3), round: (S.meta.round || 0) + 1,
    startAt: net.agora() + 4200, dur: DURACAO, family: !!S.meta.family, recap: null,
    atrapalhar: !!S.meta.atrapalhar, poder: null, semVerbos: !!S.meta.semVerbos, minLetras: minLetrasDe(S.meta), semDicas: !!S.meta.semDicas,
  });
}
$('btnComecar').onclick = comecarOnline;
$('btnDeNovo').onclick = () => (S.modo === 'online' ? comecarOnline() : novaRodadaSolo());
// volta todo mundo pra tela da sala (onde ficam as opções), sem ninguém precisar sair
$('btnConfigSala').onclick = () => { if (S.modo === 'online' && souHost()) net.atualizarMeta(S.code, { status: 'lobby' }); };

// =====================================================================
// PARTIDA
// =====================================================================
const tab = criarTabuleiro($('tabuleiro'), {
  onChange: txt => { if (txt) { limparBolha(); $('bolha').textContent = txt; } mandarTraco(); },
  onTile: (n, voltou) => { som.sfx('tile', n); if (n === 1 && !voltou) S.ultimaTentativa = agora(); },
  onSubmit: enviarPalavra,
});

const fx = criarEfeitos(document.querySelector('.tabuleiro-wrap'), tab);

// =====================================================================
// ATRAPALHAR: a partir de 1/3 da partida (1:00 de 3:00), a cada 1/6 (30 s),
// quem está com menos pontos ganha um poder pra usar em alguém
// =====================================================================
const JANELA_ESCOLHA = 9000;
function concederPoder(t) {
  const dur = S.dur * 1000, el = t - S.startAt, ini = dur / 3, passo = dur / 6;
  if (el < ini || el > dur - passo / 2) return;
  const k = Math.floor((el - ini) / passo);
  const p = S.meta && S.meta.poder;
  if ((p && p.round === S.round && p.k >= k) || S.concedido === S.round + ':' + k) return;
  const js = jogadoresDaRodada().filter(j => j.online);
  if (js.length < 2) return;
  S.concedido = S.round + ':' + k;
  const menor = Math.min(...js.map(j => j.score || 0));
  const ultimos = js.filter(j => (j.score || 0) === menor);
  const quem = ultimos[Math.floor(Math.random() * ultimos.length)];
  const tipo = TIPOS[Math.floor(Math.random() * TIPOS.length)];
  net.atualizarMeta(S.code, { poder: { round: S.round, k, para: quem.id, tipo, ate: t + JANELA_ESCOLHA } }).catch(() => {});
}

// Eu ganhei um poder? Mostra a escolha de quem atrapalhar
function verPoder() {
  const p = S.meta && S.meta.poder;
  if (!p || p.round !== S.round || S.fase !== 'jogando' || p.para !== net.meuId()) return;
  const id = p.round + ':' + p.k;
  if (S.poderVisto === id || net.agora() > p.ate) return;
  S.poderVisto = id;
  abrirEscolha(p);
}

function abrirEscolha(p) {
  const P_ = PODERES[p.tipo];
  S.escolha = p;
  $('poderIcone').textContent = P_.icone;
  $('poderNome').textContent = P_.nome;
  $('poderDesc').textContent = P_.desc;
  const alvos = jogadoresDaRodada().filter(j => j.id !== net.meuId() && j.online)
    .sort((a, b) => (b.score || 0) - (a.score || 0));
  $('poderAlvos').innerHTML = alvos.map(j => `<button class="alvo" data-id="${esc(j.id)}">
    ${avatarSVG(j.look, 38)}<div><span>${esc(j.name)}</span><small>${j.count || 0} palavras</small></div></button>`).join('');
  $('poderSheet').hidden = false;
  som.sfx('poder');
  if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
}
function fecharEscolha() { S.escolha = null; $('poderSheet').hidden = true; }
$('poderAlvos').onclick = e => {
  const b = e.target.closest('.alvo'); const p = S.escolha;
  if (!b || !p) return;
  const alvo = b.dataset.id, nome = S.players[alvo]?.name || '';
  fecharEscolha();
  net.atualizarEu(S.code, { ataque: { round: p.round, k: p.k, para: alvo, tipo: p.tipo, em: net.agora() } }).catch(() => {});
  toast(`${PODERES[p.tipo].icone} Você atrapalhou ${nome}! 😈`);
  ganharTrofeus(['pestinha']);
};

// Alguém usou um poder: se foi em mim, aplica; senão, só avisa
function verAtaques() {
  if (!S.ataquesVistos) S.ataquesVistos = new Set();
  const m = S.meta && S.meta.poder;
  for (const [id, pl] of Object.entries(S.players)) {
    const a = pl.ataque;
    if (!a || a.round !== S.round) continue;
    const chave = id + ':' + a.round + ':' + a.k;
    if (S.ataquesVistos.has(chave)) continue;
    S.ataquesVistos.add(chave);
    if (!m || m.para !== id || m.k !== a.k || net.agora() - a.em > 12000) continue; // só vale quem ganhou o poder
    if (a.para === net.meuId()) receberPoder(a.tipo, pl.name);
    else if (id !== net.meuId()) toast(`${PODERES[a.tipo].icone} ${pl.name} atrapalhou ${S.players[a.para]?.name || 'alguém'}!`);
  }
}

function receberPoder(tipo, quem) {
  if (S.fase !== 'jogando' || S.espectador) return;
  bolha(`${PODERES[tipo].icone} ${quem} te atrapalhou!`, 'atacado', 2200);
  if (navigator.vibrate) navigator.vibrate([80, 50, 80]);
  fx.aplicar(tipo);
}

let bolhaT;
// ---------- ao vivo pro espectador ----------
// Só quando tem alguém assistindo: cada um manda o traço que está fazendo e o resultado da última tentativa.
function haEspectador() {
  if (S.modo !== 'online' || S.espectador || S.fase !== 'jogando') return false;
  return Object.entries(S.players || {}).some(([id, p]) => id !== net.meuId() && p.online && p.round !== S.round);
}
let tracoT = null, tracoUlt = 0;
function mandarTraco() {
  if (!haEspectador()) return;
  clearTimeout(tracoT);
  const vai = () => { tracoUlt = Date.now(); net.atualizarEu(S.code, { traco: tab.caminho().join(',') }).catch(() => {}); };
  const falta = 150 - (Date.now() - tracoUlt);
  if (falta <= 0) vai(); else tracoT = setTimeout(vai, falta);
}
function mandarTentativa(texto, tipo, caminho) {
  if (!haEspectador()) return;
  clearTimeout(tracoT); tracoUlt = Date.now();
  net.atualizarEu(S.code, { traco: '', ultima: { w: texto, tipo, c: caminho.join(','), t: Date.now() } }).catch(() => {});
}

// espectador: acompanha um jogador (toca no nome dele no placar pra trocar)
function seguido() {
  const js = jogadoresDaRodada().sort((a, b) => (b.count || 0) - (a.count || 0));
  return js.find(p => p.id === S.seguindo) || js[0] || null;
}
function atualizarEspectador() {
  if (!S.espectador || S.fase !== 'jogando') return;
  const p = seguido();
  if (!p) return;
  const lista = Object.keys(p.words || {});
  if (S.seguindoMostrado !== p.id) { // trocou de pessoa: refaz a lista
    S.seguindoMostrado = p.id; S.vistas = new Set(lista); S.ultimaVista = p.ultima?.t || 0;
    $('achadas').innerHTML = lista.map(w => `<span class="palavra">${esc(exibir(w))}<sup>+${p.words[w]}</sup></span>`).join('');
    $('seguindoNome').textContent = p.name;
    limparBolha();
  } else {
    lista.filter(w => !S.vistas.has(w)).forEach(w => {
      S.vistas.add(w);
      const chip = document.createElement('span'); chip.className = 'palavra';
      chip.innerHTML = `${esc(exibir(w))}<sup>+${p.words[w]}</sup>`; $('achadas').prepend(chip);
    });
  }
  $('qtdAchadas').textContent = lista.length;
  const u = p.ultima;
  if (u && u.t > (S.ultimaVista || 0)) { // acabou de tentar uma palavra
    S.ultimaVista = u.t;
    const cam = String(u.c || '').split(',').filter(Boolean).map(Number);
    bolha(u.w, u.tipo, 1300); tab.espelhar([]); if (cam.length) tab.piscar(cam, u.tipo);
    S.tracoVisto = '';
  } else if ((p.traco || '') !== S.tracoVisto) { // está traçando
    S.tracoVisto = p.traco || '';
    const cam = S.tracoVisto.split(',').filter(Boolean).map(Number);
    tab.espelhar(cam);
    if (cam.length) { limparBolha(); $('bolha').textContent = cam.map(i => S.grid[i]).join(''); }
  }
}

function limparBolha() { clearTimeout(bolhaT); const b = $('bolha'); b.className = 'bolha'; b.textContent = ''; }
function bolha(texto, tipo, ms = 900) {
  const b = $('bolha'); clearTimeout(bolhaT);
  b.className = 'bolha'; void b.offsetWidth; b.className = 'bolha ' + tipo; b.textContent = texto;
  bolhaT = setTimeout(limparBolha, ms);
}

function novaRodadaSolo() {
  S.ctlSolo = {};
  iniciarRodada({ grid: gerarGrade(Date.now()), round: (S.round > 0 ? S.round : 0) + 1, startAt: Date.now() + 3600, dur: DURACAO, family: S.family });
}

// Quem entra depois de 10 s de partida assiste (e joga a próxima)
const TOLERANCIA_ENTRADA = 10000;
async function iniciarRodada(m) {
  S.round = m.round; // já marca, pra não iniciar duas vezes enquanto lê o banco
  let salvo = null, espectador = false;
  if (S.modo === 'online') {
    salvo = await net.lerEu(S.code).catch(() => null);
    const voltou = salvo && salvo.round === m.round; // recarregou a página no meio da partida
    if (!voltou) espectador = net.agora() - m.startAt > TOLERANCIA_ENTRADA;
    if (!voltou) salvo = null;
  }
  Object.assign(S, {
    round: m.round, grid: m.grid, startAt: m.startAt, dur: m.dur || DURACAO, family: !!m.family,
    achadas: new Map(), score: 0, fase: 'contagem', ultimaContagem: null, recap: null, passoAtual: -1, ganhos: null,
    possiveis: null, ultimaTentativa: 0, dicaPalavra: null, dicaNivel: 0,
    atrapalhar: !!m.atrapalhar, semVerbos: !!m.semVerbos, minLetras: minLetrasDe(m), semDicas: !!m.semDicas, ataquesVistos: new Set(), poderVisto: null, concedido: null, espectador, seguindoMostrado: null, tracoVisto: '', ultimaVista: 0,
  });
  fx.limpar(); fecharEscolha();
  if (S.semVerbos) loadVerbos().catch(() => toast('Não consegui baixar a lista de verbos. Verifique a internet.', 4000));
  $('seloSemVerbos').hidden = !S.semVerbos && !S.minLetras && !S.semDicas;
  $('seloSemVerbos').textContent = [S.semVerbos && '🚫 Sem verbos', S.minLetras && (S.minLetras >= 10 ? '🦕' : '🐘') + ` Só ${S.minLetras}+ letras`, S.semDicas && '🙈 Sem dicas'].filter(Boolean).join(' · ');
  $('achadas').innerHTML = '';
  if (salvo) {
    // recupera o que já tinha achado
    for (const [w, pts] of Object.entries(salvo.words || {})) { S.achadas.set(w, pts); S.score += pts; }
    net.atualizarEu(S.code, { ...meuPublico(), online: true }).catch(() => {});
    if (!dictReady()) await garantirDicionario();
    [...S.achadas.keys()].forEach(w => {
      const chip = document.createElement('span'); chip.className = 'palavra';
      chip.innerHTML = `${esc(exibir(w))}<sup>+${S.achadas.get(w)}</sup>`; $('achadas').prepend(chip);
    });
    toast('Você voltou pra partida! Suas palavras estão salvas 👍');
  } else if (S.modo === 'online' && !espectador) {
    net.atualizarEu(S.code, { ...meuPublico(), round: S.round, score: 0, count: 0, words: null, traco: null, ultima: null, online: true }).catch(() => {});
  }
  $('meusPontos').textContent = S.score;
  $('qtdAchadas').textContent = S.achadas.size;
  document.getElementById('telaJogo').classList.toggle('assistindo', espectador);
  $('avisoEspectador').hidden = !espectador;
  limparBolha();
  tab.setGrid(S.grid); tab.travar(true); tab.embaralharVisual();
  $('contagem').hidden = false; $('contagem').textContent = '3';
  mostrar('telaJogo');
  desenharPlacarVivo();
  som.setMusica('partida');
  pedirTelaAcesa();
  if (!dictReady()) await garantirDicionario();
}

// Dedo saiu da tela: confere a palavra
// ---------- dicas ----------
// Ficou ~9 s sem tentar nada: dica sobre a MENOR palavra que a pessoa ainda não achou.
// Cada dica nova na mesma palavra acende mais uma letra do caminho.
const ESPERA_DICA = 9000;
function darDica(t) {
  S.ultimaTentativa = t;
  const alvo = (S.possiveis || []).find(w => !S.achadas.has(w));
  if (!alvo) return;
  if (alvo !== S.dicaPalavra) { S.dicaPalavra = alvo; S.dicaNivel = 0; }
  S.dicaNivel = Math.min(S.dicaNivel + 1, alvo.length - 1);
  const cam = caminhoDe(alvo, S.grid);
  if (!cam) return;
  tab.dica(cam.slice(0, S.dicaNivel));
  const comeco = cam.slice(0, S.dicaNivel).map(i => S.grid[i]).join('');
  bolha(`💡 ${alvo.length} letras: ${comeco}${'_'.repeat(alvo.length - S.dicaNivel)}`, 'dica', 3500);
  som.sfx('brilho');
}

function enviarPalavra(letras, caminho) {
  if (S.fase !== 'jogando') return;
  S.ultimaTentativa = agora();
  if (letras.length < 3) { if (letras.length === 2) { bolha(letras, 'erro'); som.sfx('bad'); } mandarTentativa(letras.length === 2 ? letras : '', 'erro', letras.length === 2 ? caminho : []); return; }
  const plain = semAcento(letras.toLowerCase());
  const r = lookup(plain, S.family, S.semVerbos, S.minLetras || 3);
  if (!r) { bolha(letras, 'erro'); tab.piscar(caminho, 'erro'); som.sfx('bad'); mandarTentativa(letras, 'erro', caminho); return; }
  if (r.blocked === 'curta') { bolha('🐘 ' + r.word.toUpperCase(), 'erro'); tab.piscar(caminho, 'erro'); som.sfx('bad'); toast(`Nessa rodada só valem palavras com ${S.minLetras} letras ou mais!`); mandarTentativa('🐘 ' + r.word.toUpperCase(), 'erro', caminho); return; }
  if (r.blocked === 'verbo') { bolha('🚫 ' + r.word.toUpperCase(), 'erro'); tab.piscar(caminho, 'erro'); som.sfx('bad'); toast('Rodada sem verbos: essa é verbo!'); mandarTentativa('🚫 ' + r.word.toUpperCase(), 'erro', caminho); return; }
  if (r.blocked) { bolha('🙈 ' + letras, 'erro'); tab.piscar(caminho, 'erro'); som.sfx('bad'); toast('No modo família essa não vale!'); mandarTentativa('🙈 ' + letras, 'erro', caminho); return; }
  if (S.achadas.has(r.plain)) { bolha(r.word.toUpperCase() + ' já foi!', 'rep'); tab.piscar(caminho, 'rep'); som.sfx('repeat'); mandarTentativa(r.word.toUpperCase() + ' já foi!', 'rep', caminho); return; }
  const pts = pontos(r.plain.length);
  S.achadas.set(r.plain, pts); S.score += pts;
  if (r.plain === S.dicaPalavra) { S.dicaPalavra = null; S.dicaNivel = 0; tab.dica([]); }
  bolha(`${r.word.toUpperCase()} +${pts}`, 'ok');
  mandarTentativa(`${r.word.toUpperCase()} +${pts}`, 'ok', caminho);
  tab.piscar(caminho, 'ok');
  som.sfx(r.plain.length >= 6 ? 'big' : 'good', r.plain.length - 3);
  if (navigator.vibrate) navigator.vibrate(r.plain.length >= 6 ? [20, 40, 30] : 15);
  $('meusPontos').textContent = S.score;
  $('qtdAchadas').textContent = S.achadas.size;
  const chip = document.createElement('span');
  chip.className = 'palavra'; chip.innerHTML = `${esc(r.word)}<sup>+${pts}</sup>`;
  $('achadas').prepend(chip);
  if (S.modo === 'online') net.marcarPalavra(S.code, r.plain, pts, S.score, S.achadas.size).catch(() => toast('Conexão fraca… tentando de novo'));
  desenharPlacarVivo();
}

function desenharPlacarVivo() {
  const el = $('placarVivo');
  if (S.modo !== 'online') { el.innerHTML = ''; return; }
  const js = jogadoresDaRodada().map(p => p.id === net.meuId() ? { ...p, count: S.achadas.size } : p)
    .sort((a, b) => (b.count || 0) - (a.count || 0));
  // Durante a partida só mostra QUANTAS palavras cada um achou: os pontos (com exclusivas em dobro) ficam pro final.
  const seg = S.espectador ? seguido()?.id : null;
  el.innerHTML = js.map(p => `<span class="chip-jog ${p.id === net.meuId() ? 'eu' : ''} ${p.id === seg ? 'seguido' : ''}" data-id="${esc(p.id)}">
    ${avatarSVG(p.look, 28)}${esc(p.name)} <b>${p.count || 0}</b></span>`).join('');
  atualizarEspectador();
}
$('placarVivo').addEventListener('click', e => {
  const c = e.target.closest('.chip-jog');
  if (!c || !S.espectador) return;
  S.seguindo = c.dataset.id; desenharPlacarVivo();
});

// ---------- relógio ----------
function tique() {
  const t = agora();
  if (S.fase === 'contagem') {
    const falta = Math.ceil((S.startAt - t) / 1000);
    if (falta > 0) {
      if (falta !== S.ultimaContagem) {
        S.ultimaContagem = falta;
        const c = $('contagem'); c.textContent = Math.min(falta, 3); c.classList.remove('vai'); void c.offsetWidth; c.classList.add('vai');
        if (falta <= 3) som.sfx('count', 0);
      }
      return;
    }
    if (!dictReady() || (S.semVerbos && !verbosReady())) return;
    S.fase = 'jogando';
    // todas as palavras do quadro, da menor pra maior (e das mais conhecidas primeiro), pras dicas
    S.possiveis = [...resolver(S.grid, S.family, S.semVerbos, S.minLetras || 3)].sort((a, b) => a.length - b.length || raridade(a) - raridade(b));
    S.ultimaTentativa = t; S.dicaPalavra = null; S.dicaNivel = 0; tab.dica([]);
    const c = $('contagem'); c.textContent = 'JÁ!'; som.sfx('count', 1);
    setTimeout(() => { c.hidden = true; }, 500);
    if (!S.espectador) tab.travar(false);
  }
  if (S.fase === 'jogando') {
    const resta = Math.max(0, S.startAt + S.dur * 1000 - t);
    const seg = Math.ceil(resta / 1000);
    $('barraTempo').style.transform = `scaleX(${resta / (S.dur * 1000)})`;
    const mostra = fx.relogio(seg); // o "Relógio maluco" só muda o que aparece
    $('txtTempo').textContent = `${Math.floor(mostra / 60)}:${String(mostra % 60).padStart(2, '0')}`;
    const acabando = mostra <= 10;
    $('barraTempo').parentElement.classList.toggle('acabando', acabando);
    som.sincronizarPartida((t - S.startAt) / 1000);
    if (seg <= 45) som.setUrgencia(seg <= 10 ? 1.18 : 1.08); // só vale pro sintetizador (a gravada já acelera sozinha)
    if (acabando && mostra !== S.ultimaContagem && mostra > 0) { S.ultimaContagem = mostra; som.sfx('tick'); }
    if (resta <= 0) { tab.dica([]); acabouTempo(); }
    else if (!S.semDicas && !S.espectador && !tab.segurando() && t - S.ultimaTentativa > ESPERA_DICA) darDica(t);
    if (S.modo === 'online' && S.atrapalhar) {
      if (souHost()) concederPoder(t);
      if (S.escolha) {
        const falta = S.escolha.ate - t;
        $('poderBarra').style.transform = `scaleX(${Math.max(0, falta / JANELA_ESCOLHA)})`;
        if (falta <= 0) { fecharEscolha(); toast('⌛ O poder passou…'); }
      }
    }
  }
  if (S.fase === 'espera' && t >= S.recapIni) comecarRecap();
  if (S.fase === 'recap') rodarRecap(t);
}
// setInterval (e não requestAnimationFrame) pra continuar andando mesmo com a aba em segundo plano
setInterval(tique, 50);

function acabouTempo() {
  S.fase = 'espera';
  fx.limpar(); fecharEscolha();
  tab.travar(true);
  som.sfx('end'); som.setMusica('recap');
  liberarTela();
  $('contagem').hidden = false; $('contagem').textContent = '⏰';
  S.recapIni = S.startAt + S.dur * 1000 + (S.modo === 'online' ? GRACA_RECAP : 1200);
  if (S.modo === 'online' && souHost()) net.atualizarMeta(S.code, { status: 'ended' }).catch(() => {});
}

// =====================================================================
// RECAPITULAÇÃO
// =====================================================================
// Mínimo de letras da sala: 0 = desligado. Salas antigas guardavam só "min5" (sim/não).
function minLetrasDe(m) { return m?.minLetras || (m?.min5 ? 5 : 0); }
function textoMin(n) { return n >= 10 ? `(só valem palavras GIGANTES, com ${n} letras ou mais 😱)` : `(só valem palavras com ${n} letras ou mais)`; }

function dadosDaRodada() {
  if (S.modo !== 'online') return [{ id: 'eu', name: P.tag, look: P.look, palavras: [...S.achadas.keys()] }];
  // Proteção: só entra na recapitulação palavra que dá pra formar NESTE quadro (com as regras da sala).
  // Se sobrar alguma palavra velha de outra partida no banco, ela não aparece.
  const validas = dictReady() && S.grid ? resolver(S.grid, S.family, S.semVerbos, S.minLetras || 3) : null;
  const filtra = ws => validas ? ws.filter(w => validas.has(w)) : ws;
  const js = jogadoresDaRodada().map(p => ({ id: p.id, name: p.name, look: p.look, palavras: filtra(Object.keys(p.words || {})) }));
  const eu = js.find(p => p.id === net.meuId());
  if (eu) eu.palavras = [...new Set([...eu.palavras, ...S.achadas.keys()])];
  else if (!S.espectador) js.push({ id: net.meuId(), name: P.tag, look: P.look, palavras: [...S.achadas.keys()] });
  return js.sort((a, b) => a.id.localeCompare(b.id));
}

// A maior palavra que dava pra formar (empate: a mais conhecida)
function maiorPossivel() {
  if (!dictReady() || !S.grid) return null;
  const ws = [...resolver(S.grid, S.family, S.semVerbos, S.minLetras || 3)];
  ws.sort((a, b) => b.length - a.length || raridade(a) - raridade(b));
  return ws[0] || null;
}

// Gritinhos da recapitulação: iguais em todos os celulares (escolha pela própria palavra)
const GRITOS = {
  5: ['Boa!', 'Uau!', 'Olha só!', 'Show!'],
  6: ['Eita!', 'Caramba!', 'Opa, opa!', 'Mandou bem!'],
  7: ['Incrível!', 'Que isso?!', 'Arrasou!', 'Brabo!'],
  8: ['Monstro!', 'Absurdo!', 'Genial!', 'Socorro!'],
  9: ['LENDÁRIO!', 'Inacreditável!', 'Ninguém segura!', 'Dicionário ambulante!'],
};
function grito(w) {
  if (w.length < 5) return '';
  const lista = GRITOS[Math.min(w.length, 9)];
  let h = 0; for (const c of w) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return lista[h % lista.length];
}

// Miniatura do quadro FORA do card: montada uma vez por recapitulação; a cada palavra
// só trocam as letras acesas e o traço (o quadro em si não se mexe)
function montarMini() {
  const el = $('recapMini');
  el.innerHTML = `<div class="mini-quadro" aria-hidden="true">${[...S.grid].map(ch => `<span class="mq">${esc(ch)}</span>`).join('')}
    <svg viewBox="0 0 600 600"><path pathLength="1" d=""/></svg></div>`;
  el.hidden = true;
}
function mostrarMini(w) {
  const el = $('recapMini');
  if (!w || !S.grid) { el.hidden = true; return; }
  el.hidden = false;
  const cam = caminhoDe(w, S.grid) || [];
  const atraso = Math.min(110, 700 / Math.max(cam.length, 1));
  const cel = el.querySelectorAll('.mq');
  cel.forEach(c => { c.className = 'mq'; c.style.removeProperty('--d'); });
  void el.offsetWidth; // reinicia as animações
  cam.forEach((i, k) => { cel[i].className = 'mq on' + (k === 0 ? ' ini' : ''); cel[i].style.setProperty('--d', Math.round(k * atraso) + 'ms'); });
  const velho = el.querySelector('path'), novo = velho.cloneNode();
  novo.setAttribute('d', cam.map((i, k) => `${k ? 'L' : 'M'}${(i % 6) * 100 + 50} ${Math.floor(i / 6) * 100 + 50}`).join(' '));
  novo.style.setProperty('--t', Math.round(cam.length * atraso) + 'ms');
  velho.replaceWith(novo);
}

// Placar da recapitulação: bonequinhos com os pontos crescendo
function montarPlacarRecap() {
  const js = Object.values(S.recapJog).sort((a, b) => a.name.localeCompare(b.name, 'pt'));
  $('recapPlacar').innerHTML = js.map(j => `<span class="pl-jog" data-id="${esc(j.id)}">
    <span class="pl-av">${avatarSVG(j.look, 34)}</span><span class="pl-nome">${esc(j.name)}</span></span>`).join('');
}
// sem mostrar o total: só o bonequinho comemora quando recebe pontos (assim ninguém calcula o vencedor antes)
function atualizarPlacarRecap(totais, quemPula = []) {
  $('recapPlacar').querySelectorAll('.pl-jog').forEach(el => {
    if (quemPula.includes(el.dataset.id)) { el.classList.remove('pulou'); void el.offsetWidth; el.classList.add('pulou'); }
  });
}
// "+N" sai do card e voa até o bonequinho de quem achou a palavra
function voarPontos(p) {
  const vel = velRecap(), real = p.dur / vel;
  const atraso = Math.min(750, real * 0.35), dur = Math.min(650, real * 0.4);
  const passo = S.passoAtual;
  setTimeout(() => {
    if (S.passoAtual !== passo || S.fase !== 'recap') return;
    const origem = document.querySelector('#recapPalco .valor');
    if (!origem) return;
    const o = origem.getBoundingClientRect(), ox = o.left + o.width / 2, oy = o.top + o.height / 2;
    origem.classList.add('foi');
    p.quem.forEach((id, k) => {
      const alvo = document.querySelector(`#recapPlacar .pl-jog[data-id="${CSS.escape(id)}"] .pl-av`);
      if (!alvo) return;
      const a = alvo.getBoundingClientRect(), dx = a.left + a.width / 2 - ox, dy = a.top + a.height / 2 - oy;
      const v = document.createElement('div');
      v.className = 'voo-pontos' + (p.excl ? ' excl' : '');
      v.textContent = '+' + p.pts;
      v.style.left = ox + 'px'; v.style.top = oy + 'px';
      document.body.appendChild(v);
      const fim = () => { v.remove(); if (S.passoAtual === passo) { atualizarPlacarRecap({ ...p.antes, ...Object.fromEntries(p.quem.slice(0, k + 1).map(i => [i, p.depois[i]])) }, [id]); som.sfx('moeda', k); } };
      if (!v.animate) { fim(); return; }
      const an = v.animate([
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx * 0.45}px), calc(-50% + ${dy * 0.45 - 30}px)) scale(1.35)`, opacity: 1, offset: 0.4 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.45)`, opacity: 0.7 },
      ], { duration: dur, easing: 'ease-in', delay: k * 60 });
      an.onfinish = fim;
    });
  }, atraso);
}

// tamanho da letra para a palavra caber numa linha só
const tamPalavra = w => `style="font-size:min(54px, ${(112 / Math.max(w.length, 5)).toFixed(1)}vw)"`;

function comecarRecap() {
  const js = dadosDaRodada();
  S.recapJog = Object.fromEntries(js.map(j => [j.id, j]));
  const maior = maiorPossivel();
  S.recap = montarRecap(js, maior);
  S.passoAtual = -1;
  S.fase = 'recap';
  montarReacoes(); montarMini(); montarPlacarRecap();
  // XP e desbloqueios
  const eu = S.modo === 'online' ? net.meuId() : 'eu';
  const chave = `${S.code || 'solo'}:${S.round}:${S.startAt}`;
  S.ganhos = S.espectador || !S.recapJog[eu] ? null : darRecompensas(chave, S.recap.final[eu] || 0, S.recap.vencedores.includes(eu), js.length, S.recapJog[eu].palavras, S.recap.nExcl[eu] || 0,
    { solo: S.modo !== 'online', family: S.family, maior });
  mostrar('telaRecap');
}

// Controle da recapitulação (só o anfitrião mexe; todo mundo segue o mesmo relógio):
// tempo = base + (agora − ancora) × vel, ou "base" parado se pausado
const ctlRecap = () => (S.modo === 'online' ? (S.meta && S.meta.recap) || {} : S.ctlSolo);
// "ate": acelerando até as palavras de 5+ letras; ao chegar lá, volta pra velocidade normal
const VEL_ATE = 6;
function tempoRecap(t, c = ctlRecap()) {
  if (c.ancora == null) return t - S.recapIni;
  if (c.pausado) return c.base;
  if (c.ate != null) {
    const chega = c.ancora + (c.ate - c.base) / VEL_ATE; // instante em que chega no alvo
    return t < chega ? c.base + (t - c.ancora) * VEL_ATE : c.ate + (t - chega);
  }
  return c.base + (t - c.ancora) * (c.vel || 1);
}
function velRecap(t = agora(), c = ctlRecap()) {
  if (c.ate != null) return tempoRecap(t, c) < c.ate ? VEL_ATE : 1;
  return c.vel || 1;
}
// Próximo passo onde começa uma sequência de palavras de 5+ letras (depois do passo atual)
function alvoCinco(i) {
  const ps = S.recap.passos, cinco = p => p && p.t === 'palavra' && p.w.length >= 5;
  for (let k = Math.max(i + 1, 1); k < ps.length; k++) if (cinco(ps[k]) && !cinco(ps[k - 1])) return ps[k].ini;
  return null;
}
function mudarCtl(fn) {
  const t = agora(), c = ctlRecap();
  const atual = { base: tempoRecap(t, c), ancora: t, vel: c.ate != null ? 1 : (c.vel || 1), pausado: !!c.pausado, ate: null };
  fn(atual);
  if (S.modo === 'online') net.atualizarMeta(S.code, { recap: atual }); else S.ctlSolo = atual;
}

function rodarRecap(t) {
  const c = ctlRecap();
  const ms = tempoRecap(t, c);
  const host = souHost(), vel = velRecap(t, c);
  const indo = c.ate != null && ms < c.ate;
  $('btnCinco').hidden = indo || alvoCinco(passoEm(S.recap, ms)) == null;
  $('btnPausa').textContent = c.pausado ? '▶ Continuar' : '⏸ Pausar';
  $('btnRapido').textContent = indo || vel === 1 ? '⏩ Acelerar' : `⏩ ${vel}x`;
  $('btnRapido').classList.toggle('ligado', !indo && vel > 1);
  $('recapCtl').hidden = !host;
  $('btnPular').hidden = ms >= S.recap.inicioRanking;
  $('recapAviso').textContent = c.pausado && !host ? '⏸ Pausado pelo anfitrião' : (indo ? '⏩ Acelerando até as palavras de 5 letras…' : (!host && vel > 1 ? `⏩ Passando em ${vel}x` : ''));
  if (ms >= S.recap.total) { irProFim(); return; }
  const i = passoEm(S.recap, ms);
  if (i !== S.passoAtual) { S.passoAtual = i; desenharPasso(S.recap.passos[i]); }
}

// ---------- reações na recapitulação ----------
function montarReacoes() {
  const lista = ['👏', '❤️', '😂', '😠', '🔥', S.family ? '👎' : '🖕'];
  $('reacoes').innerHTML = lista.map(e => `<button class="reacao" data-e="${e}" aria-label="Reagir ${e}">${e}</button>`).join('');
  S.reacoesVistas = new Map();
  for (const [id, p] of Object.entries(S.players || {})) if (p.reacao) S.reacoesVistas.set(id, p.reacao.n);
}
let ultimaReacao = 0, contReacao = 0;
$('reacoes').addEventListener('click', e => {
  const b = e.target.closest('.reacao'); if (!b) return;
  const agoraMs = Date.now();
  if (agoraMs - ultimaReacao < 200) return; // sem metralhadora de emoji
  ultimaReacao = agoraMs;
  b.classList.remove('apertou'); void b.offsetWidth; b.classList.add('apertou');
  soltarEmoji(b.dataset.e, '');
  if (S.modo === 'online') net.atualizarEu(S.code, { reacao: { e: b.dataset.e, n: ++contReacao + Math.floor(agoraMs / 1000) * 1000, em: net.agora() } }).catch(() => {});
});
function verReacoes() {
  if (!S.reacoesVistas) return;
  for (const [id, p] of Object.entries(S.players || {})) {
    const r = p.reacao;
    if (!r || id === net.meuId() || S.reacoesVistas.get(id) === r.n) continue;
    S.reacoesVistas.set(id, r.n);
    if (net.agora() - r.em < 3000) soltarEmoji(r.e, p.name);
  }
}
function soltarEmoji(e, nome) {
  const d = document.createElement('div');
  d.className = 'emoji-voando';
  d.style.left = (12 + Math.random() * 76) + 'vw';
  d.style.setProperty('--gira', (Math.random() * 40 - 20).toFixed(0) + 'deg');
  d.innerHTML = `<span>${e}</span>${nome ? `<small>${esc(nome)}</small>` : ''}`;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 1100);
}

function cartaoJogador(id, tam = 56) {
  const j = S.recapJog[id] || {};
  return `<div>${avatarSVG(j.look, tam)}<span>${esc(j.name)}</span></div>`;
}

function desenharPasso(p) {
  const palco = $('recapPalco');
  // no ranking o placar some (a ordem final é revelada lá)
  $('recapPlacar').hidden = p.secao === 'Ranking' || p.t === 'campeao';
  atualizarPlacarRecap(p.antes);
  mostrarMini(p.t === 'palavra' || p.t === 'maior' ? p.w : null);
  $('recapSecao').textContent = p.t === 'titulo' ? '' : (p.secao || '');
  $('recapProg').textContent = p.t === 'palavra' ? `${p.n} de ${p.de}` : '';
  let html = '';
  if (p.t === 'titulo') {
    html = `<div class="rc titulo"><h2>${esc(p.h)}</h2>${p.p ? `<p>${esc(p.p)}</p>` : ''}</div>`;
    som.sfx(p.som || 'whoosh');
  } else if (p.t === 'palavra') {
    const nomes = p.quem.map(id => cartaoJogador(id, p.quem.length > 3 ? 44 : 56)).join('');
    html = `<div class="rc ${p.excl ? 'exclusiva' : ''}">
      ${p.excl ? '<span class="selo">⭐ EXCLUSIVA · VALE DOBRADO</span>' : ''}
      <div class="palavra-grande" ${tamPalavra(p.w)}>${esc(exibir(p.w).toUpperCase())}</div>
      <span class="valor">+${p.pts}${p.excl ? ` <small>(${p.base}×2)</small>` : ''}</span>
      <div class="quem">${nomes}</div>
      ${grito(p.w) ? `<span class="grito g${Math.min(p.w.length, 9)}">${grito(p.w)}</span>` : ''}</div>`;
    som.sfx(p.excl ? 'brilho' : 'reveal', p.w.length - 3);
    if (p.w.length >= 7) setTimeout(() => som.sfx('big'), 180);
    setTimeout(() => voarPontos(p));
  } else if (p.t === 'maior') {
    html = `<div class="rc maior">
      <span class="selo">🔍 CURIOSIDADE</span>
      <p class="maior-txt">A maior palavra que dava pra formar era</p>
      <div class="palavra-grande" ${tamPalavra(p.w)}>${esc(exibir(p.w).toUpperCase())}</div>
      <span class="valor">${p.w.length} letras</span>
      ${p.quem.length
        ? `<p class="maior-txt">🎉 E foi achada por:</p><div class="quem">${p.quem.map(id => cartaoJogador(id, 56)).join('')}</div>`
        : `<p class="maior-txt">😱 Ninguém achou!</p>`}</div>`;
    som.sfx(p.som || 'brilho');
    if (p.quem.length) confete(50);
  } else if (p.t === 'rank') {
    html = `<div class="rc">
      <div class="lugar">${p.pos}º lugar</div>
      <div class="boneco-pula">${avatarSVG(S.recapJog[p.id].look, 120)}</div>
      <div class="nome-grande">${esc(S.recapJog[p.id].name)}</div>
      <div class="placar-grande">${p.score} pontos</div></div>`;
    som.sfx('count', p.pos === 2 ? 1 : 0);
  } else if (p.t === 'suspense') {
    html = `<div class="rc titulo suspense"><div class="tambor">🥁</div><h2>${p.pos === 1 ? 'E quem venceu foi…' : `E em ${p.pos}º lugar…`}</h2></div>`;
    som.sfx('rufar');
  } else if (p.t === 'campeao') {
    const nomes = p.ids.map(id => S.recapJog[id].name);
    const titulo = !p.varios ? 'Sua pontuação' : p.ids.length > 1 ? '🤝 EMPATE NO TOPO!' : '🏆 CAMPEÃO DA RODADA! 🏆';
    html = `<div class="rc campeao">
      <div class="lugar">${titulo}</div>
      <div class="quem vencedores">${p.ids.map(id => p.varios
        ? comemoracaoHTML(S.recapJog[id].look, p.ids.length > 1 ? 96 : 140)
        : `<div class="boneco-pula">${avatarSVG(S.recapJog[id].look, 150)}</div>`).join('')}</div>
      <div class="nome-grande">${nomes.map(esc).join(' & ')}</div>
      <div class="placar-grande">${p.score} pontos</div></div>`;
    som.sfx('fanfarra'); confete(p.varios ? 160 : 90);
    if (navigator.vibrate) navigator.vibrate([60, 80, 60, 80, 200]);
  }
  palco.innerHTML = html;
}

$('btnPausa').onclick = () => mudarCtl(c => { c.pausado = !c.pausado; });
$('btnRapido').onclick = () => mudarCtl(c => { c.vel = c.vel >= 3 ? 1 : c.vel + 1; c.pausado = false; });
// acelera até a próxima leva de palavras de 5+ letras e volta pra velocidade normal ao chegar
$('btnCinco').onclick = () => mudarCtl(c => {
  const ate = alvoCinco(passoEm(S.recap, c.base));
  if (ate == null) return;
  c.ate = ate; c.vel = 1; c.pausado = false;
});
// pula direto pro fim (curiosidade + ranking), sem pausa
$('btnPular').onclick = () => mudarCtl(c => { c.base = Math.max(c.base, S.recap.inicioRanking); c.pausado = false; });

function irProFim() {
  S.fase = 'fim';
  som.setMusica('menu');
  desenharFim();
  mostrar('telaFim');
}

// =====================================================================
// RESULTADO FINAL
// =====================================================================
function desenharFim() {
  if (!S.recap) return;
  const R = S.recap, eu = S.modo === 'online' ? net.meuId() : 'eu';
  const js = Object.values(S.recapJog).map(j => ({ ...j, score: R.final[j.id] || 0 }))
    .sort((a, b) => b.score - a.score || b.palavras.length - a.palavras.length);
  const varios = js.length > 1;

  $('podio').innerHTML = js.slice(0, 3).map((p, i) => `
    <div class="degrau p${i + 1}">
      ${avatarSVG(p.look, 60)}
      <span class="nome">${['🥇', '🥈', '🥉'][i]} ${esc(p.name)}</span>
      <div class="bloco">${p.score}</div>
    </div>`).join('');

  const g = S.ganhos;
  if (g) {
    const f = faixaNivel(P.xp || 0);
    $('ganhos').hidden = false;
    $('ganhos').innerHTML = `<div class="xp-ganho">+${g.ganho} XP</div>
      <div class="nivel-linha"><span class="nivel">Nv ${f.n}</span><div class="xp"><div style="width:${Math.round(f.frac * 100)}%"></div></div></div>
      ${g.subiu ? `<div class="desbloqueio">🎉 Subiu pro nível ${g.nivel}!</div>` : ''}
      ${g.novos.length ? `<div>Desbloqueou: <b>${g.novos.map(esc).join(', ')}</b></div><button class="mini" id="btnVerBoneco">👕 Usar no meu boneco</button>` : ''}`;
    if (g.trofeus && g.trofeus.length) {
      $('ganhos').insertAdjacentHTML('beforeend', `<div class="trofeus-novos">${g.trofeus.map(id => { const t = trofeu(id); return `<span class="tr-mini ${t.grau}">${t.icone} ${esc(t.nome)}</span>`; }).join('')}</div>`);
      if (!g.trofeusMostrados) { g.trofeusMostrados = true; g.trofeus.forEach(mostrarTrofeu); }
    }
    const bv = $('btnVerBoneco'); if (bv) bv.onclick = abrirEditor;
    if (precisaSalvar() && (g.subiu || g.novos.length || (P.games || 0) >= 2)) {
      $('ganhos').insertAdjacentHTML('beforeend', `<div class="lembrete-salvar">💾 Seu progresso só está neste celular.
        <button id="btnSalvarGoogle" class="botao-google"><b style="color:#4285f4">G</b> Salvar com Google</button>
        <small>ou com e-mail, na tela inicial</small></div>`);
      $('btnSalvarGoogle').onclick = async () => { await entrarGoogle(); if (net.conta().logado) $('ganhos').querySelector('.lembrete-salvar')?.remove(); };
    }
  } else $('ganhos').hidden = true;

  $('ranking').innerHTML = (varios ? '<p class="legenda">⭐ amarelo = exclusiva (só essa pessoa achou, vale o dobro)</p>' : '') + js.map((p, i) => {
    const ws = p.palavras.slice().sort((a, b) => b.length - a.length || a.localeCompare(b));
    return `<details ${p.id === eu ? 'open' : ''}>
      <summary><b>${i + 1}º</b>${avatarSVG(p.look, 34)}${esc(p.name)}
        <small>${ws.length} palavras</small><span class="pts">${p.score} pts</span></summary>
      <div class="achadas">${ws.map(w => {
        const ex = varios && R.quem.get(w).length === 1;
        return `<span class="palavra ${ex ? 'exclusiva' : ''}" data-w="${esc(w)}" role="button" tabindex="0">${esc(exibir(w))}<sup>+${pontos(w.length) * (ex ? 2 : 1)}</sup></span>`;
      }).join('') || '<small>nenhuma 😅</small>'}</div>
    </details>`;
  }).join('');

  if (dictReady() && S.grid) {
    const todas = [...resolver(S.grid, S.family, S.semVerbos, S.minLetras || 3)].filter(w => !R.quem.has(w));
    todas.sort((a, b) => (raridade(a) < 60000 ? 0 : 1) - (raridade(b) < 60000 ? 0 : 1) || b.length - a.length || raridade(a) - raridade(b));
    $('escondidas').innerHTML = todas.slice(0, 18).map(w => `<span class="palavra" data-w="${esc(w)}" role="button" tabindex="0">${esc(exibir(w))}<sup>+${pontos(w.length)}</sup></span>`).join('')
      || '<small>Vocês acharam tudo! 🤯</small>';
  }
  const podeRepetir = souHost();
  $('btnDeNovo').hidden = !podeRepetir;
  $('btnConfigSala').hidden = !(podeRepetir && S.modo === 'online');
  $('esperandoNovo').hidden = podeRepetir;
}

// ---------- tela acesa durante a partida ----------
let wake = null;
async function pedirTelaAcesa() { try { wake = await navigator.wakeLock?.request('screen'); } catch {} }
function liberarTela() { try { wake?.release(); } catch {} wake = null; }
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.fase === 'jogando') pedirTelaAcesa(); });

// ---------- partida ----------
desenharInicio();
// Recarregou a página estando numa sala? Volta direto pra ela.
async function voltarPraSala() {
  let sala = null;
  try { sala = sessionStorage.getItem('cp_sala'); } catch {}
  if (!sala || sala !== (params.get('sala') || '').toUpperCase() || !P.tag || !net.onlineDisponivel()) return;
  try { await net.conectar(); if (await net.salaExiste(sala)) await entrarNaSala(sala); } catch (e) { console.warn(e); }
}
sincronizarPerfil().then(voltarPraSala);
loadDict().catch(() => {});

// modo de teste local: window.__poder('gelo') aplica um poder em mim
if (net.modoLocal()) { window.__poder = tipo => fx.aplicar(tipo); window.__entrarGoogle = entrarGoogle; window.__enviar = (letras, cam = []) => enviarPalavra(letras, cam); window.__S = S; window.__net = net; }
