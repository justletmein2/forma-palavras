// Dicionário, grade e "solucionador" (acha todas as palavras de uma grade).
// palavras.txt: uma palavra por linha, já com acento, da mais comum para a mais rara.

export function semAcento(w) {
  return w.normalize('NFD').replace(/[̀-ͯ]/g, '');
}

let display = null;   // Map: "coracao" -> "coração"
let rank = null;      // Map: "coracao" -> posição de frequência (menor = mais comum)
let sorted = null;    // chaves ordenadas, para busca de prefixo
let palavroes = null; // Set de chaves sem acento
let loading = null;
let verbos = null;    // Set de chaves sem acento que são só verbo (modo "sem verbos")
let carregandoVerbos = null;

export function dictReady() { return !!display; }

export function loadDict(base = '') {
  if (loading) return loading;
  loading = (async () => {
    const [txt, pal] = await Promise.all([
      fetch(base + 'palavras.txt').then(r => { if (!r.ok) throw new Error('dicionário'); return r.text(); }),
      fetch(base + 'palavroes.txt').then(r => r.ok ? r.text() : ''),
    ]);
    const lines = txt.split('\n');
    display = new Map();
    rank = new Map();
    for (let i = 0; i < lines.length; i++) {
      const w = lines[i].trim();
      if (!w) continue;
      const k = semAcento(w);
      if (!display.has(k)) { display.set(k, w); rank.set(k, i); }
    }
    sorted = Array.from(display.keys()).sort();
    palavroes = new Set(pal.split('\n').map(s => s.trim()).filter(Boolean));
  })();
  return loading;
}

// verbos.txt: formas verbais (sem acento). Gerado a partir do léxico MorphoBr (licença Apache 2.0):
// entra o que só existe como verbo, mais infinitivos e gerúndios; palavras que também são
// substantivo/adjetivo de uso comum (casa, jogo, canto...) ficam de fora e continuam valendo.
export function loadVerbos(base = '') {
  if (carregandoVerbos) return carregandoVerbos;
  carregandoVerbos = fetch(base + 'verbos.txt')
    .then(r => { if (!r.ok) throw new Error('verbos'); return r.text(); })
    .then(t => { verbos = new Set(t.split('\n').map(s => s.trim()).filter(Boolean)); })
    .catch(e => { carregandoVerbos = null; throw e; });
  return carregandoVerbos;
}
export function verbosReady() { return !!verbos; }
export const ehVerbo = plain => !!(verbos && verbos.has(plain));

export function lookup(plain, family, semVerbos = false, minLetras = 3) {
  const k = plain.toLowerCase();
  if (k.length < 3 || !display.has(k)) return null;
  if (k.length < minLetras) return { blocked: 'curta', word: display.get(k) };
  if (family && palavroes.has(k)) return { blocked: true };
  if (semVerbos && verbos && verbos.has(k)) return { blocked: 'verbo', word: display.get(k) };
  return { word: display.get(k), plain: k };
}

export function pontos(len) {
  if (len <= 3) return 1;
  if (len === 4) return 2;
  if (len === 5) return 3;
  if (len === 6) return 5;
  if (len === 7) return 7;
  if (len === 8) return 10;
  return 10 + 3 * (len - 8);
}

// ---------- grade ----------

// Frequência de letras do português (acentos e ç já juntados à letra base).
const PESOS = {
  A: 14, E: 12.5, O: 10, S: 7.8, R: 6.5, I: 6.4, N: 5, D: 5, M: 4.7, U: 4.6, T: 4.4,
  C: 3.9, L: 2.9, P: 2.6, V: 1.6, G: 1.3, H: 1.0, B: 1.1, F: 1.0, Q: 0.5, Z: 0.5, J: 0.4, X: 0.25,
};
const LETRAS = Object.keys(PESOS);
const TOTAL = LETRAS.reduce((s, l) => s + PESOS[l], 0);

export function rng(seed) { // mulberry32
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gradeAleatoria(rand) {
  const g = [];
  for (let i = 0; i < 36; i++) {
    let r = rand() * TOTAL;
    for (const l of LETRAS) { r -= PESOS[l]; if (r <= 0) { g.push(l); break; } }
    if (g.length <= i) g.push('A');
  }
  // Q sem U por perto não forma nada: troca por outra letra.
  for (let i = 0; i < 36; i++) {
    if (g[i] === 'Q' && !vizinhos(i).some(j => g[j] === 'U')) g[i] = 'R';
  }
  return g.join('');
}

export const N = 6;
const VIZ = Array.from({ length: 36 }, (_, i) => {
  const r = Math.floor(i / N), c = i % N, out = [];
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    if (!dr && !dc) continue;
    const rr = r + dr, cc = c + dc;
    if (rr >= 0 && rr < N && cc >= 0 && cc < N) out.push(rr * N + cc);
  }
  return out;
});
export function vizinhos(i) { return VIZ[i]; }
export function adjacentes(a, b) { return VIZ[a].includes(b); }

function temPrefixo(p) {
  let lo = 0, hi = sorted.length;
  while (lo < hi) { const m = (lo + hi) >> 1; if (sorted[m] < p) lo = m + 1; else hi = m; }
  return lo < sorted.length && sorted[lo].startsWith(p);
}

// Todas as palavras (sem acento) que dá pra formar na grade.
export function resolver(grid, family = false, semVerbos = false, minLetras = 3) {
  const g = grid.toLowerCase();
  const achadas = new Set();
  const usado = new Array(36).fill(false);
  const dfs = (i, pre) => {
    const w = pre + g[i];
    if (!temPrefixo(w)) return;
    if (w.length >= minLetras && display.has(w) && !(family && palavroes.has(w)) && !(semVerbos && verbos && verbos.has(w))) achadas.add(w);
    if (w.length >= 13) return;
    usado[i] = true;
    for (const j of VIZ[i]) if (!usado[j]) dfs(j, w);
    usado[i] = false;
  };
  for (let i = 0; i < 36; i++) dfs(i, '');
  return achadas;
}

// Gera várias grades e fica com a mais "rica" (mais palavras de uso comum).
// minLetras > 3 (modo palavras grandes): testa mais quadros e só conta as palavras que valem
// Palavras gigantes (11+ letras) quase nunca aparecem num quadro sorteado ao acaso:
// nesse caso o quadro já nasce com 2 ou 3 delas "plantadas" e o resto é sorteado.
const gigantes = new Map();
function candidatasGigantes(m) {
  if (!gigantes.has(m)) gigantes.set(m, [...display.keys()].filter(w => w.length >= m && w.length <= m + 2 && /^[a-z]+$/.test(w)
    && !palavroes.has(w) && (rank.get(w) ?? 1e9) < 120000));
  return gigantes.get(m);
}
function plantar(rand, g, w) { // tenta encaixar w num caminho de casas vizinhas (pode reaproveitar letra igual)
  const usado = new Set();
  const vai = (i, k) => {
    if (usado.has(i) || (g[i] && g[i] !== w[k])) return null;
    usado.add(i);
    if (k === w.length - 1) return [i];
    const viz = [...VIZ[i]].sort(() => rand() - 0.5);
    for (const j of viz) { const r = vai(j, k + 1); if (r) return [i, ...r]; }
    usado.delete(i); return null;
  };
  const ini = [...Array(36).keys()].sort(() => rand() - 0.5);
  for (const i of ini) { const cam = vai(i, 0); if (cam) { cam.forEach((c, k) => g[c] = w[k]); return true; } }
  return false;
}
function gradePlantada(rand, m) {
  const lista = candidatasGigantes(m), g = Array(36).fill('');
  if (!lista.length) return gradeAleatoria(rand);
  for (let n = 0, tent = 0; n < 3 && tent < 12; tent++) if (plantar(rand, g, lista[Math.floor(rand() * lista.length)])) n++;
  const resto = gradeAleatoria(rand).toLowerCase();
  return g.map((l, i) => l || resto[i]).join('').toUpperCase();
}

export function gerarGrade(seed = Date.now(), minLetras = 3) {
  const rand = rng(seed);
  let melhor = null, melhorNota = -1;
  for (let t = 0; t < (minLetras > 3 ? 40 : 14); t++) {
    const g = minLetras >= 11 ? gradePlantada(rand, minLetras) : gradeAleatoria(rand);
    const ws = resolver(g, true, false, minLetras);
    let nota = 0;
    for (const w of ws) if (rank.get(w) < 60000) nota += 1 + w.length / 4;
    if (nota > melhorNota) { melhorNota = nota; melhor = g; }
  }
  return melhor;
}

export function exibir(plain) { return display.get(plain) || plain; }
export function raridade(plain) { return rank.get(plain) ?? 1e9; }
export function ehPalavrao(plain) { return palavroes.has(plain); }

// Um caminho no quadro que forma a palavra (lista de casas), ou null
export function caminhoDe(plain, grid) {
  const g = grid.toLowerCase(), w = plain.toLowerCase(), res = [], usado = new Set();
  const vai = (i, k) => {
    if (g[i] !== w[k] || usado.has(i)) return false;
    usado.add(i); res.push(i);
    if (k === w.length - 1) return true;
    for (const j of VIZ[i]) if (vai(j, k + 1)) return true;
    usado.delete(i); res.pop(); return false;
  };
  for (let i = 0; i < 36; i++) if (vai(i, 0)) return res;
  return null;
}
