// Tela única de "Personalizar boneco", usada pelo portal e pelos jogos (menos a Cripta de Cristal).
// O boneco é um só: fica no perfil do Firebase (cacapalavras/profiles/{uid}/look), então mudar aqui
// muda em todos os jogos. Quem chama passa o perfil e uma função pra salvar.
//
//   import { abrirEditorBoneco } from '/forma-palavras/js/boneco-editor.js';
//   const novo = await abrirEditorBoneco({ perfil: { tag, look, xp, ach }, salvar: async ({ look, tag }) => {...}, pedirNome: true });
//   // novo = { look, tag } se salvou, ou null se cancelou
// Abas: Personagem / Cabeça / Roupa / Festa; dentro de cada aba, uma fileira com as partes.
// Looks favoritos (3 espaços) ficam guardados no aparelho (vale em todos os jogos do site).
import { avatarSVG, CATALOGO, PARTES, GRUPOS, EXPRESSOES, partesDe, normalizar, rotuloCor, liberado, nivelDe, faixaNivel, lookPadrao, CONQUISTAS, textoFrase } from './avatar.js';
import { darVida } from './boneco-vivo.js';

const CSS = `
.be-fundo { position: fixed; inset: 0; z-index: 9999; background: rgba(12,6,34,.78); display: flex; align-items: flex-end; justify-content: center;
  font-family: Nunito, "Trebuchet MS", system-ui, sans-serif; -webkit-tap-highlight-color: transparent; animation: beEntra .18s ease-out; }
@keyframes beEntra { from { opacity: 0; } }
.be-caixa { width: min(480px, 100%); max-height: 94vh; display: flex; flex-direction: column; background: #2a2163; color: #fff;
  border: 3px solid #ffd23f; border-bottom: 0; border-radius: 24px 24px 0 0; box-shadow: 0 -10px 40px rgba(0,0,0,.45);
  padding: 16px 14px max(14px, env(safe-area-inset-bottom)); box-sizing: border-box; animation: beSobe .22s ease-out; }
@keyframes beSobe { from { transform: translateY(40px); } }
.be-topo { display: flex; align-items: center; gap: 12px; }
.be-previa { padding: 0; width: 112px; height: 112px; flex: none; border-radius: 50%; border: 3px solid #ffd23f; overflow: hidden; background: #e9e2ff; box-shadow: 0 5px 0 rgba(0,0,0,.3); }
.be-previa svg { width: 100%; height: 100%; display: block; }
.be-info { flex: 1; min-width: 0; }
.be-info h2 { margin: 0; font-size: 22px; color: #ffd23f; font-weight: 900; }
.be-info small { display: block; color: #9fe6ff; font-weight: 800; font-size: 13px; margin-top: 2px; }
.be-xp { height: 7px; background: rgba(255,255,255,.15); border-radius: 4px; overflow: hidden; margin-top: 6px; }
.be-xp i { display: block; height: 100%; background: linear-gradient(90deg, #ffd23f, #ff9f1c); }
.be-nome { margin-top: 8px; width: 100%; box-sizing: border-box; font: inherit; font-weight: 800; font-size: 16px; padding: 9px 12px; border-radius: 12px;
  border: 2px solid #5a4aa8; background: #1b1440; color: #fff; }
.be-topo, .be-favs, .be-abas, .be-subs, .be-aviso, .be-botoes { flex: none; }
.be-abas { display: flex; gap: 6px; overflow-x: auto; padding: 14px 2px 8px; scrollbar-width: none; }
.be-abas::-webkit-scrollbar { display: none; }
.be-aba { flex: none; font: inherit; font-weight: 800; font-size: 14px; color: #fff; background: #3a2f80; border: 2px solid transparent; border-radius: 999px; padding: 8px 14px; cursor: pointer; }
.be-aba.on { background: #ffd23f; color: #3a1d00; }
.be-itens { flex: 1; overflow-y: auto; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; padding: 4px 2px 10px; min-height: 160px; }
.be-item { position: relative; font: inherit; color: #fff; background: #1b1440; border: 2px solid #3a2f80; border-radius: 16px; padding: 6px 4px 6px; cursor: pointer;
  display: flex; flex-direction: column; align-items: center; gap: 3px; }
.be-item svg { width: 100%; max-width: 64px; height: auto; aspect-ratio: 1; border-radius: 50%; }
.be-item span { font-size: 11px; font-weight: 800; line-height: 1.1; text-align: center; opacity: .9; }
.be-item.on { border-color: #ffd23f; background: #3a2f80; box-shadow: 0 0 0 3px rgba(255,210,63,.25); }
.be-item.preso { opacity: .5; }
.be-item .be-req { font-size: 10px; color: #ffd23f; }
.be-cad { position: absolute; top: 4px; right: 6px; font-size: 13px; }
.be-botoes { display: flex; gap: 10px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,.12); }
.be-botoes button { flex: 1; font: inherit; font-weight: 900; font-size: 17px; border: 0; border-radius: 14px; padding: 13px; cursor: pointer; min-height: 48px; }
.be-salvar { background: linear-gradient(#ffd23f, #ff9f1c); color: #3a1d00; box-shadow: 0 4px 0 #b35c00; }
.be-cancelar { background: #3a2f80; color: #fff; box-shadow: 0 4px 0 rgba(0,0,0,.3); flex: .6 !important; }
.be-botoes button:active { transform: translateY(3px); box-shadow: none; }
.be-aviso { min-height: 18px; color: #ff9fb0; font-weight: 800; font-size: 13px; text-align: center; padding-top: 6px; }
.be-subs { display: flex; gap: 6px; overflow-x: auto; padding: 0 2px 8px; scrollbar-width: none; }
.be-subs::-webkit-scrollbar { display: none; }
.be-sub { flex: none; font: inherit; font-weight: 800; font-size: 13px; color: #cfc6ff; background: transparent; border: 2px solid #4a3d99; border-radius: 10px; padding: 6px 11px; cursor: pointer; min-height: 36px; }
.be-sub.on { color: #fff; border-color: #9fe6ff; background: #3a2f80; }
.be-item.txt { min-height: 64px; justify-content: center; }
.be-item.txt span { font-size: 13px; }
.be-favs { display: flex; gap: 8px; align-items: center; padding-top: 10px; }
.be-favs b { font-size: 12px; color: #9fe6ff; font-weight: 800; margin-right: 2px; }
.be-fav { position: relative; width: 46px; height: 46px; flex: none; border-radius: 50%; border: 2px dashed #5a4aa8; background: #1b1440; padding: 0; cursor: pointer; color: #9fe6ff; font: inherit; font-weight: 900; font-size: 18px; }
.be-fav svg { width: 100%; height: 100%; display: block; border-radius: 50%; }
.be-fav.cheio { border-style: solid; border-color: #ffd23f; }
.be-guardar { font: inherit; font-weight: 800; font-size: 12px; color: #3a1d00; background: #9fe6ff; border: 0; border-radius: 10px; padding: 7px 10px; cursor: pointer; margin-left: auto; min-height: 36px; }
.be-guardar.on { background: #ffd23f; }
.be-previa { cursor: pointer; }
.be-dado { font: inherit; font-weight: 800; font-size: 13px; color: #9fe6ff; background: none; border: 0; text-decoration: underline; cursor: pointer; padding: 4px 0 0; }
`;
let cssPosto = false;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const TAG_OK = /^[\p{L}\p{N}_]{3,14}$/u;

const FAV_K = 'boneco_favoritos';
const lerFavs = () => { try { const f = JSON.parse(localStorage.getItem(FAV_K) || '[]'); return Array.isArray(f) ? f.slice(0, 3) : []; } catch { return []; } };
const gravarFavs = f => { try { localStorage.setItem(FAV_K, JSON.stringify(f)); } catch {} };
const EXPR_NOME = { neutro: 'normal', feliz: 'feliz', bravo: 'bravo', surpreso: 'susto', triste: 'triste' };

export function abrirEditorBoneco({ perfil = {}, salvar, pedirNome = false } = {}) {
  if (!cssPosto) { cssPosto = true; const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); }
  return new Promise(resolve => {
    const nv = nivelDe(perfil.xp || 0), faixa = faixaNivel(perfil.xp || 0), ach = perfil.ach || {};
    let rascunho = { ...lookPadrao(), ...normalizar(perfil.look || {}) };
    let grupo = 'corpo', parte = 'tipo', expr = 0, guardando = false;
    let favs = lerFavs();
    const fundo = document.createElement('div');
    fundo.className = 'be-fundo';
    fundo.innerHTML = `<div class="be-caixa" role="dialog" aria-modal="true" aria-label="Personalizar boneco">
      <div class="be-topo">
        <button class="be-previa" type="button" aria-label="Ver as caretas do boneco"></button>
        <div class="be-info">
          <h2>${perfil.tag ? esc(perfil.tag) : 'Seu boneco'}</h2>
          <small>Nível ${nv} · vale em todos os jogos</small>
          <div class="be-xp"><i style="width:${Math.round(faixa.frac * 100)}%"></i></div>
          ${pedirNome ? `<input class="be-nome" maxlength="14" placeholder="Seu nome (3 a 14 letras)" value="${esc(perfil.tag || '')}" autocomplete="off">` : ''}
          <button class="be-dado" type="button">Sortear um visual</button>
        </div>
      </div>
      <div class="be-favs"></div>
      <div class="be-abas" role="tablist"></div>
      <div class="be-subs"></div>
      <div class="be-itens"></div>
      <div class="be-aviso"></div>
      <div class="be-botoes"><button class="be-cancelar" type="button">Voltar</button><button class="be-salvar" type="button">Salvar</button></div>
    </div>`;
    document.body.appendChild(fundo);
    const $ = s => fundo.querySelector(s);
    const vivo = darVida($('.be-previa'));
    const nomeParte = k => {
      const p = PARTES.find(([x]) => x === k);
      if (k === 'corRoupa' && rascunho.tipo !== 'pessoa') return rotuloCor(rascunho.tipo);
      return p ? p[1] : k;
    };

    function desenharFavs() {
      $('.be-favs').innerHTML = `<b>Favoritos</b>` + [0, 1, 2].map(i => favs[i]
        ? `<button class="be-fav cheio" data-i="${i}" type="button" aria-label="${guardando ? 'Guardar no espaço ' + (i + 1) : 'Vestir o favorito ' + (i + 1)}">${avatarSVG(favs[i], 42)}</button>`
        : `<button class="be-fav" data-i="${i}" type="button" aria-label="Espaço ${i + 1} vazio">${guardando ? '+' : ''}</button>`).join('')
        + `<button class="be-guardar ${guardando ? 'on' : ''}" type="button">${guardando ? 'Toque num espaço' : 'Guardar este'}</button>`;
    }
    function desenhar() {
      $('.be-previa').innerHTML = avatarSVG(rascunho, 112, { expr: EXPRESSOES[expr] });
      const visiveis = partesDe(rascunho);
      const grupos = GRUPOS.map(([g, n, ps]) => [g, n, ps.filter(k => visiveis.includes(k) && CATALOGO[k])]).filter(([, , ps]) => ps.length);
      if (!grupos.some(([g]) => g === grupo)) grupo = 'corpo';
      const ps = grupos.find(([g]) => g === grupo)[2];
      if (!ps.includes(parte)) parte = ps[0];
      $('.be-abas').innerHTML = grupos.map(([g, n]) => `<button class="be-aba ${g === grupo ? 'on' : ''}" data-g="${g}" role="tab" aria-selected="${g === grupo}">${esc(n)}</button>`).join('');
      $('.be-subs').innerHTML = ps.length > 1 ? ps.map(k => `<button class="be-sub ${k === parte ? 'on' : ''}" data-k="${k}" type="button">${esc(nomeParte(k))}</button>`).join('') : '';
      const texto = parte === 'frase' || parte === 'comemora';
      $('.be-itens').innerHTML = CATALOGO[parte].map(it => {
        const ok = liberado(it, nv, ach);
        return `<button class="be-item ${texto ? 'txt' : ''} ${rascunho[parte] === it.id ? 'on' : ''} ${ok ? '' : 'preso'}" data-id="${it.id}" type="button">
          ${ok ? '' : '<span class="be-cad" aria-hidden="true">🔒</span>'}
          ${texto ? '' : avatarSVG({ ...rascunho, [parte]: it.id }, 64)}<span>${esc(parte === 'frase' ? textoFrase(it.id) : it.nome)}</span>
          ${ok ? '' : `<span class="be-req">${it.ach ? (it.ach.startsWith('j_') ? 'Jogando' : 'Troféu') : 'Nível ' + it.lvl}</span>`}</button>`;
      }).join('');
      desenharFavs();
    }
    function fechar(res) { vivo.parar(); fundo.remove(); resolve(res); }
    $('.be-abas').onclick = e => {
      const b = e.target.closest('.be-aba'); if (!b) return;
      grupo = b.dataset.g; parte = ''; desenhar();
    };
    $('.be-subs').onclick = e => {
      const b = e.target.closest('.be-sub'); if (!b) return;
      parte = b.dataset.k; desenhar();
      $('.be-subs .on')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    };
    $('.be-itens').onclick = e => {
      const b = e.target.closest('.be-item'); if (!b) return;
      const it = CATALOGO[parte].find(x => x.id === b.dataset.id);
      if (!liberado(it, nv, ach)) {
        $('.be-aviso').textContent = it.ach ? `🔒 Pra liberar: ${CONQUISTAS[it.ach] || 'ganhe um troféu especial'}` : `🔒 Libera no nível ${it.lvl}`;
        return;
      }
      $('.be-aviso').textContent = '';
      // trocou de personagem: bichinho começa com lencinho, gente/alien/robô sem
      if (parte === 'tipo' && it.id !== rascunho.tipo) {
        const bicho = !['pessoa', 'alien', 'robo'].includes(it.id);
        if (bicho && rascunho.pescoco === 'nada') rascunho.pescoco = 'lenco';
        if (!bicho && rascunho.pescoco === 'lenco') rascunho.pescoco = 'nada';
      }
      rascunho[parte] = it.id; expr = 0; desenhar(); vivo.falar(500);
    };
    // tocar no boneco grande mostra as caretas
    $('.be-previa').onclick = () => {
      expr = (expr + 1) % EXPRESSOES.length; desenhar();
      $('.be-aviso').textContent = ['pessoa', 'alien', 'robo'].includes(rascunho.tipo) ? `Careta: ${EXPR_NOME[EXPRESSOES[expr]]}` : '';
    };
    $('.be-favs').onclick = e => {
      if (e.target.closest('.be-guardar')) { guardando = !guardando; desenharFavs(); return; }
      const b = e.target.closest('.be-fav'); if (!b) return;
      const i = +b.dataset.i;
      if (guardando) {
        favs[i] = { ...rascunho }; favs = [0, 1, 2].map(j => favs[j] || null); gravarFavs(favs);
        guardando = false; $('.be-aviso').textContent = `Guardado no espaço ${i + 1} ⭐`; desenharFavs(); return;
      }
      if (!favs[i]) { $('.be-aviso').textContent = 'Espaço vazio: toque em "Guardar este" primeiro.'; return; }
      // veste o favorito, mas só com as peças que já estão liberadas
      const f = normalizar(favs[i]), novo = { ...rascunho };
      for (const [k, v] of Object.entries(f)) {
        const it = CATALOGO[k] && CATALOGO[k].find(x => x.id === v);
        if (it && liberado(it, nv, ach)) novo[k] = v;
      }
      rascunho = novo; expr = 0; $('.be-aviso').textContent = ''; desenhar(); vivo.falar(600);
    };
    $('.be-dado').onclick = () => {
      // sorteia só entre o que já está liberado (personagem, comemoração e frase ficam)
      const novo = { ...rascunho };
      for (const k of partesDe(novo)) {
        if (k === 'comemora' || k === 'frase' || k === 'tipo' || !CATALOGO[k]) continue;
        const opcoes = CATALOGO[k].filter(it => liberado(it, nv, ach));
        if (opcoes.length) novo[k] = opcoes[Math.floor(Math.random() * opcoes.length)].id;
      }
      rascunho = novo; expr = 0; desenhar(); vivo.falar(700);
    };
    $('.be-cancelar').onclick = () => fechar(null);
    fundo.addEventListener('click', e => { if (e.target === fundo) fechar(null); });
    $('.be-salvar').onclick = async () => {
      const tag = pedirNome ? $('.be-nome').value.trim() : perfil.tag;
      if (pedirNome && !TAG_OK.test(tag || '')) { $('.be-aviso').textContent = 'O nome precisa de 3 a 14 letras ou números, sem espaço.'; $('.be-nome').focus(); return; }
      const b = $('.be-salvar'); b.disabled = true; b.textContent = 'Salvando…';
      try {
        const erro = salvar ? await salvar({ look: rascunho, tag }) : null;
        if (erro) { $('.be-aviso').textContent = erro; b.disabled = false; b.textContent = 'Salvar'; return; }
        fechar({ look: rascunho, tag });
      } catch (e) {
        $('.be-aviso').textContent = 'Não deu pra salvar agora. Tenta de novo?'; b.disabled = false; b.textContent = 'Salvar';
      }
    };
    desenhar();
  });
}
