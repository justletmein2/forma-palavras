// Bonequinho/bonequinha em SVG + catálogo de cosméticos e o que desbloqueia cada um.
// lvl: nível necessário. ach: conquista necessária (vitoria, longa, exclusivas, maratona).

export const CATALOGO = {
  tipo: [
    { id: 'pessoa', nome: 'Pessoa' }, { id: 'caramelo', nome: 'Carmelinha' }, { id: 'morcego', nome: 'Drácula' },
    { id: 'passaro', nome: 'Passarinho' }, { id: 'maltes', nome: 'Maltesinha' }, { id: 'gato', nome: 'Gatinho' },
    { id: 'alien', nome: 'Alien' }, { id: 'robo', nome: 'Robô' },
  ],
  // comemoração do vencedor (só aparece no card de campeão, no fim da recapitulação)
  comemora: [
    { id: 'pulinho', nome: 'Pulinhos' }, { id: 'giro', nome: 'Giro' }, { id: 'danca', nome: 'Dancinha', lvl: 2 },
    { id: 'gigante', nome: 'Fica gigante', lvl: 3 }, { id: 'foguete', nome: 'Foguete', lvl: 4 }, { id: 'cambalhota', nome: 'Cambalhota', lvl: 5 },
    { id: 'estrelas', nome: 'Chuva de estrelas', lvl: 7 }, { id: 'disco', nome: 'Discoteca', lvl: 9 }, { id: 'aura', nome: 'Aura dourada', ach: 'vitoria' },
  ],
  frase: [
    { id: 'ganhei', nome: 'Ganhei! 🎉' }, { id: 'facil', nome: 'Foi fácil!' }, { id: 'gg', nome: 'GG! 🤝', lvl: 2 },
    { id: 'dicionario', nome: 'Sou um dicionário! 📖', lvl: 3 }, { id: 'manga', nome: 'Chupa essa manga! 🥭', lvl: 4 },
    { id: 'aprendam', nome: 'Aprendam comigo 😎', lvl: 5 }, { id: 'lenco', nome: 'Alguém tem um lencinho? 🤧', lvl: 6 },
    { id: 'suei', nome: 'Nem suei 😅', lvl: 8 }, { id: 'realeza', nome: 'Realeza das letras 👑', lvl: 10 },
    { id: 'proximo', nome: 'Próximo! 💅', lvl: 12 }, { id: 'imparavel', nome: 'Sou imparável! 🚀', ach: 'maratona' },
    { id: 'platinei', nome: 'Platinei! 🏆', ach: 'platina' },
  ],
  // orelhas da Maltesinha
  orelhas: [
    { id: 'curtas', nome: 'Curtinhas' }, { id: 'medias', nome: 'Médias' }, { id: 'compridas', nome: 'Compridas', lvl: 3 },
    { id: 'super', nome: 'Supercompridas', lvl: 6 }, { id: 'gigantes', nome: 'Arrastando no chão', lvl: 10 },
  ],
  corAlien: [
    { id: 'verde', nome: 'Verdinho', cor: '#8ee36b' }, { id: 'azul', nome: 'Azulzinho', cor: '#79c7ff' },
    { id: 'roxo', nome: 'Roxinho', cor: '#b28cff', lvl: 2 }, { id: 'rosa', nome: 'Rosinha', cor: '#ff9fd0', lvl: 3 },
    { id: 'laranja', nome: 'Laranja', cor: '#ffb05c', lvl: 5 }, { id: 'prata', nome: 'Prateado', cor: '#c9d1de', lvl: 7 },
    { id: 'neon', nome: 'Neon', cor: '#4dff7a', lvl: 9 }, { id: 'galaxia', nome: 'Galáxia', cor: '#2c2f6e', lvl: 12 },
    { id: 'dourado', nome: 'Dourado', cor: '#e8b923', ach: 'vitoria' },
  ],
  modeloAlien: [
    { id: 'antenas', nome: 'Anteninhas' }, { id: 'tresolhos', nome: 'Três olhos', lvl: 2 }, { id: 'orelhudo', nome: 'Orelhudo', lvl: 4 },
    { id: 'cabecudo', nome: 'Cabeçudo', lvl: 6 }, { id: 'tentaculos', nome: 'Tentáculos', lvl: 8 }, { id: 'ciclope', nome: 'Ciclope', lvl: 10 },
  ],
  corRobo: [
    { id: 'prata', nome: 'Prateado', cor: '#c9d1de' }, { id: 'azul', nome: 'Azul', cor: '#7fb8e6' },
    { id: 'vermelho', nome: 'Vermelho', cor: '#f0727a', lvl: 2 }, { id: 'amarelo', nome: 'Amarelo', cor: '#ffd35c', lvl: 3 },
    { id: 'verde', nome: 'Verde', cor: '#7fdc9a', lvl: 4 }, { id: 'rosa', nome: 'Rosa', cor: '#ffadd6', lvl: 5 },
    { id: 'preto', nome: 'Preto fosco', cor: '#3b3f4f', lvl: 7 }, { id: 'cobre', nome: 'Cobre', cor: '#d08a5a', lvl: 9 },
    { id: 'dourado', nome: 'Dourado', cor: '#e8b923', ach: 'vitoria' },
  ],
  modeloRobo: [
    { id: 'quadrado', nome: 'Quadradão' }, { id: 'redondo', nome: 'Redondinho' }, { id: 'tv', nome: 'Cara de TV', lvl: 3 },
    { id: 'antigo', nome: 'Retrô', lvl: 5 }, { id: 'visor', nome: 'Visor', lvl: 7 }, { id: 'urso', nome: 'Robô-urso', lvl: 9 },
  ],
  // cores do gatinho (a maioria desbloqueia jogando)
  pelagem: [
    { id: 'laranja', nome: 'Laranjinha' }, { id: 'cinza', nome: 'Cinzinha' }, { id: 'preto', nome: 'Pretinho', lvl: 2 },
    { id: 'branco', nome: 'Branquinho', lvl: 3 }, { id: 'frajola', nome: 'Frajola', lvl: 4 }, { id: 'siames', nome: 'Siamês', lvl: 5 },
    { id: 'rajado', nome: 'Rajado', lvl: 6 }, { id: 'tricolor', nome: 'Tricolor', lvl: 7 }, { id: 'rosa', nome: 'Rosinha', lvl: 9 },
    { id: 'lilas', nome: 'Lilás', lvl: 11 }, { id: 'galaxia', nome: 'Galáxia', lvl: 14 }, { id: 'dourado', nome: 'Dourado', ach: 'vitoria' },
  ],
  // cores do passarinho (funciona como o tom de pele)
  plumagem: [
    { id: 'sanhaco', nome: 'Sanhaço' }, { id: 'maritaca', nome: 'Maritaca' }, { id: 'sabia', nome: 'Sabiá' },
  ],
  pele: [
    { id: 'p1', nome: 'Tom 1', cor: '#ffe0c7' }, { id: 'p2', nome: 'Tom 2', cor: '#f6c7a1' },
    { id: 'p3', nome: 'Tom 3', cor: '#e0a47a' }, { id: 'p4', nome: 'Tom 4', cor: '#c07f55' },
    { id: 'p5', nome: 'Tom 5', cor: '#8d5a3b' }, { id: 'p6', nome: 'Tom 6', cor: '#5e3a27' },
    { id: 'verde', nome: 'Alien', cor: '#9be37a', lvl: 12 }, { id: 'azul', nome: 'Avatar', cor: '#7cc8ff', lvl: 16 },
  ],
  cabelo: [
    { id: 'curto', nome: 'Curtinho' }, { id: 'longo', nome: 'Comprido' }, { id: 'cacheado', nome: 'Cacheado' },
    { id: 'rabo', nome: 'Rabo de cavalo' }, { id: 'careca', nome: 'Careca' },
    { id: 'espetado', nome: 'Espetado', lvl: 2 }, { id: 'chiquinha', nome: 'Maria-chiquinha', lvl: 3 },
    { id: 'coque', nome: 'Coque', lvl: 4 }, { id: 'blackpower', nome: 'Black power', lvl: 5 },
    { id: 'moicano', nome: 'Moicano', lvl: 8 },
    { id: 'chanel', nome: 'Chanel' }, { id: 'franja', nome: 'Franjinha' }, { id: 'raspado', nome: 'Raspadinho' },
    { id: 'topete', nome: 'Topete', lvl: 2 }, { id: 'lado', nome: 'Franja de lado', lvl: 3 },
    { id: 'trancas', nome: 'Tranças', lvl: 5 }, { id: 'dreads', nome: 'Dreads', lvl: 6 },
    { id: 'ondulado', nome: 'Ondulado' }, { id: 'repicado', nome: 'Repicado', lvl: 2 }, { id: 'coquealto', nome: 'Coque no alto', lvl: 4 },
    { id: 'riscalado', nome: 'Repartido de lado' }, { id: 'riscameio', nome: 'Repartido no meio' },
    { id: 'meiolongo', nome: 'Meio comprido', lvl: 2 }, { id: 'ladolongo', nome: 'De lado comprido', lvl: 3 },
  ],
  corBarba: [
    { id: 'auto', nome: 'Igual ao cabelo' }, { id: 'preto', nome: 'Preta', cor: '#2a1f1a' }, { id: 'castanho', nome: 'Castanha', cor: '#6b3f22' },
    { id: 'ruivo', nome: 'Ruiva', cor: '#d9622b' }, { id: 'loiro', nome: 'Loira', cor: '#e0b23e' }, { id: 'grisalho', nome: 'Grisalha', cor: '#c9c9d4', lvl: 3 },
    { id: 'branco', nome: 'Branca', cor: '#f4f1ea', lvl: 5 },
  ],
  corOlhos: [
    { id: 'preto', nome: 'Pretos', cor: '#24183f' }, { id: 'castanho', nome: 'Castanhos', cor: '#7a4a24' }, { id: 'mel', nome: 'Mel', cor: '#c58a2e' },
    { id: 'verde', nome: 'Verdes', cor: '#3f9a55' }, { id: 'azul', nome: 'Azuis', cor: '#3c86d8' }, { id: 'cinza', nome: 'Cinzentos', cor: '#7f8a99', lvl: 2 },
    { id: 'violeta', nome: 'Violeta', cor: '#8a5cd6', lvl: 8 }, { id: 'vermelho', nome: 'Vampiro', cor: '#d33a3a', lvl: 12 },
  ],
  barba: [
    { id: 'nada', nome: 'Sem barba' }, { id: 'bigodinho', nome: 'Bigodinho' }, { id: 'curta', nome: 'Barba por fazer' },
    { id: 'cavanhaque', nome: 'Cavanhaque' }, { id: 'costeletas', nome: 'Costeletas', lvl: 2 },
    { id: 'cheia', nome: 'Barba cheia', lvl: 3 }, { id: 'lenhador', nome: 'Barba de lenhador', lvl: 7 },
  ],
  corCabelo: [
    { id: 'preto', nome: 'Preto', cor: '#2a1f1a' }, { id: 'castanho', nome: 'Castanho', cor: '#6b3f22' },
    { id: 'loiro', nome: 'Loiro', cor: '#f2c94c' }, { id: 'ruivo', nome: 'Ruivo', cor: '#d9622b' },
    { id: 'grisalho', nome: 'Grisalho', cor: '#c9c9d4', lvl: 3 }, { id: 'rosa', nome: 'Rosa', cor: '#ff7eb6', lvl: 4 },
    { id: 'azulc', nome: 'Azul', cor: '#36b6ff', lvl: 6 }, { id: 'verdec', nome: 'Verde', cor: '#2fd47a', lvl: 7 },
    { id: 'roxo', nome: 'Roxo', cor: '#8f6bff', lvl: 9 }, { id: 'arcoiris', nome: 'Arco-íris', cor: 'url(#arco)', lvl: 15 },
  ],
  olhos: [
    { id: 'normal', nome: 'Normal' }, { id: 'feliz', nome: 'Felizinho' }, { id: 'piscando', nome: 'Piscadinha', lvl: 2 },
    { id: 'sono', nome: 'Sonolento', lvl: 3 }, { id: 'brilho', nome: 'Brilhando', lvl: 5 },
    { id: 'estrela', nome: 'Estrelas', lvl: 10 }, { id: 'coracao', nome: 'Corações', lvl: 13 },
  ],
  boca: [
    { id: 'sorriso', nome: 'Sorriso' }, { id: 'risada', nome: 'Risadão' }, { id: 'o', nome: 'Ohhh', lvl: 2 },
    { id: 'lingua', nome: 'Linguinha', lvl: 4 }, { id: 'dentuco', nome: 'Dentucinho', lvl: 6 }, { id: 'gato', nome: 'Gatinho', lvl: 11 },
  ],
  roupa: [
    { id: 'camiseta', nome: 'Camiseta' }, { id: 'listrada', nome: 'Listrada', lvl: 2 }, { id: 'moletom', nome: 'Moletom', lvl: 3 },
    { id: 'vestido', nome: 'Vestido', lvl: 4 }, { id: 'macacao', nome: 'Macacão', lvl: 6 }, { id: 'smoking', nome: 'Smoking', lvl: 9 },
    { id: 'heroi', nome: 'Super-herói', lvl: 14 }, { id: 'astronauta', nome: 'Astronauta', lvl: 18 },
  ],
  corRoupa: [
    { id: 'rosa', nome: 'Rosa', cor: '#ff5fa2' }, { id: 'azul', nome: 'Azul', cor: '#36b6ff' }, { id: 'verde', nome: 'Verde', cor: '#2fd47a' },
    { id: 'amarelo', nome: 'Amarelo', cor: '#ffd23f' }, { id: 'roxo', nome: 'Roxo', cor: '#8f6bff' }, { id: 'laranja', nome: 'Laranja', cor: '#ff9f43' },
    { id: 'preto', nome: 'Preto', cor: '#33334d', lvl: 5 }, { id: 'ouro', nome: 'Dourado', cor: '#e8b923', lvl: 12 },
  ],
  chapeu: [
    { id: 'nada', nome: 'Nada' }, { id: 'bone', nome: 'Boné', lvl: 2 }, { id: 'laco', nome: 'Laço', lvl: 3 },
    { id: 'gorro', nome: 'Gorro', lvl: 4 }, { id: 'festa', nome: 'Chapéu de festa', lvl: 5 }, { id: 'gatinho', nome: 'Orelhas de gato', lvl: 7 },
    { id: 'bruxa', nome: 'Chapéu de bruxa', lvl: 10 }, { id: 'cartola', nome: 'Cartola', lvl: 13 },
    { id: 'coroa', nome: 'Coroa', ach: 'vitoria' }, { id: 'aureola', nome: 'Auréola', ach: 'maratona' },
    { id: 'obra', nome: 'Capacete de obra', ach: 'j_torre' }, { id: 'aviador', nome: 'Gorro de aviador', ach: 'j_rasante' },
    { id: 'kart', nome: 'Capacete de corrida', ach: 'j_corrida' },
  ],
  corChapeu: [
    { id: 'auto', nome: 'Original' }, { id: 'vermelho', nome: 'Vermelho', cor: '#ef4a3c' }, { id: 'laranja', nome: 'Laranja', cor: '#ff8a3d' },
    { id: 'amarelo', nome: 'Amarelo', cor: '#ffd23f' }, { id: 'verde', nome: 'Verde', cor: '#2fbf6a' }, { id: 'azul', nome: 'Azul', cor: '#2f7bf6' },
    { id: 'rosa', nome: 'Rosa', cor: '#ff6f9f' }, { id: 'preto', nome: 'Preto', cor: '#33334d' }, { id: 'branco', nome: 'Branco', cor: '#f4f4f8', lvl: 3 },
  ],
  // "acessorio" = o que vai no rosto/cabeça (o nome ficou o antigo pra não quebrar looks salvos)
  acessorio: [
    { id: 'nada', nome: 'Nada' }, { id: 'oculos', nome: 'Óculos', lvl: 2 },
    { id: 'bigode', nome: 'Bigodão', lvl: 4 }, { id: 'escuros', nome: 'Óculos escuros', lvl: 6 }, { id: 'fone', nome: 'Fone de ouvido', lvl: 8 },
    { id: 'curativo', nome: 'Curativo', lvl: 3 }, { id: 'estrelas', nome: 'Óculos estrela', ach: 'longa' },
    { id: 'monoculo', nome: 'Monóculo', ach: 'exclusivas' }, { id: 'flor', nome: 'Florzinha' },
    { id: 'osso', nome: 'Ossinho', lvl: 6 }, { id: 'tapaolho', nome: 'Tapa-olho pirata', lvl: 7 },
  ],
  pescoco: [
    { id: 'nada', nome: 'Nada' }, { id: 'lenco', nome: 'Lencinho' }, { id: 'amarrado', nome: 'Lenço amarrado' },
    { id: 'coleira', nome: 'Coleira' }, { id: 'sininho', nome: 'Coleira com sininho' }, { id: 'gravata', nome: 'Gravata-borboleta', lvl: 2 },
    { id: 'cachecol', nome: 'Cachecol', lvl: 4 }, { id: 'perolas', nome: 'Colar de pérolas', lvl: 5 },
    { id: 'medalha', nome: 'Medalha de ouro', ach: 'vitoria' }, { id: 'palheta', nome: 'Colar de palheta', ach: 'j_palhetada' },
    { id: 'aviador', nome: 'Cachecol de aviador', ach: 'j_rasante' },
  ],
  bochecha: [
    { id: 'nada', nome: 'Nada' }, { id: 'sardas', nome: 'Sardas' }, { id: 'pintinha', nome: 'Pintinha' },
    { id: 'coradas', nome: 'Bem coradinhas', lvl: 2 }, { id: 'bochechas', nome: 'Corações', lvl: 3 }, { id: 'estrelinhas', nome: 'Estrelinhas', lvl: 6 },
  ],
  fundo: [
    { id: 'lilas', nome: 'Lilás', cor: '#e9e2ff' }, { id: 'menta', nome: 'Menta', cor: '#d6f7e3' }, { id: 'pessego', nome: 'Pêssego', cor: '#ffe3cf' },
    { id: 'ceu', nome: 'Céu', cor: '#d5efff', lvl: 2 }, { id: 'chiclete', nome: 'Chiclete', cor: '#ffd3e8', lvl: 3 },
    { id: 'sol', nome: 'Sol', cor: '#fff1a8', lvl: 5 }, { id: 'noite', nome: 'Noite', cor: '#2b2a5c', lvl: 11 },
    { id: 'patinhas', nome: 'Patinhas', cor: '#ffe6f1' }, { id: 'bolinhas', nome: 'Bolinhas', cor: '#d9f1ff' },
    { id: 'nuvens', nome: 'Nuvens', cor: '#bfe6ff', lvl: 2 }, { id: 'listras', nome: 'Listras', cor: '#fff3c4', lvl: 3 },
    { id: 'coracoes', nome: 'Corações', cor: '#ffdbe7', lvl: 4 }, { id: 'pordosol', nome: 'Pôr do sol', cor: '#ffb27a', lvl: 6 },
    { id: 'estrelado', nome: 'Céu estrelado', cor: '#26245a', lvl: 8 }, { id: 'arcoiris', nome: 'Arco-íris', cor: '#e8f7ff', lvl: 10 },
    { id: 'confete', nome: 'Confete', cor: '#fff8ee', ach: 'maratona' },
    { id: 'platina', nome: 'Platina', cor: '#dfe7f1', ach: 'platina' },
    { id: 'ceuhub', nome: 'Céu claro', cor: '#cfe6ff' }, { id: 'areia', nome: 'Areia', cor: '#ffe3c8' }, { id: 'doce', nome: 'Doce', cor: '#ffe0ea' },
    { id: 'tomate', nome: 'Tomate', cor: '#ff8a6a', lvl: 2 }, { id: 'azulao', nome: 'Azulão', cor: '#2f7bf6', lvl: 3 },
  ],
};

export const PARTES = [
  ['tipo', 'Personagem'], ['plumagem', 'Cor das penas'], ['pelagem', 'Cor do pelo'], ['orelhas', 'Orelhas'],
  ['corAlien', 'Cor do alien'], ['modeloAlien', 'Modelo'], ['corRobo', 'Cor da lataria'], ['modeloRobo', 'Modelo'], ['pele', 'Pele'], ['cabelo', 'Cabelo'], ['corCabelo', 'Cor do cabelo'], ['barba', 'Barba'], ['corBarba', 'Cor da barba'], ['olhos', 'Olhos'], ['corOlhos', 'Cor dos olhos'], ['boca', 'Boca'],
  ['bochecha', 'Bochechas'], ['acessorio', 'Rosto'], ['roupa', 'Roupa'], ['corRoupa', 'Cor da roupa'], ['pescoco', 'Pescoço'], ['chapeu', 'Chapéu'], ['corChapeu', 'Cor do chapéu'], ['fundo', 'Fundo'],
  ['comemora', 'Comemoração'], ['frase', 'Frase de vitória'],
];

// Partes que valem para os bichinhos (o resto é só para pessoa)
export const PARTES_BICHO = ['tipo', 'olhos', 'bochecha', 'acessorio', 'corRoupa', 'pescoco', 'chapeu', 'corChapeu', 'fundo'];
// abas do editor: cada aba junta várias partes
export const GRUPOS = [
  ['corpo', 'Personagem', ['tipo', 'plumagem', 'pelagem', 'orelhas', 'corAlien', 'modeloAlien', 'corRobo', 'modeloRobo', 'pele', 'fundo']],
  ['cabeca', 'Cabeça', ['cabelo', 'corCabelo', 'barba', 'corBarba', 'olhos', 'corOlhos', 'boca', 'bochecha', 'acessorio']],
  ['roupa', 'Roupa', ['roupa', 'corRoupa', 'pescoco', 'chapeu', 'corChapeu']],
  ['festa', 'Festa', ['comemora', 'frase']],
];
// expressões (só pessoa, alien e robô; os bichinhos ficam sempre com a mesma cara)
export const EXPRESSOES = ['neutro', 'feliz', 'bravo', 'surpreso', 'triste'];
const SO_BICHO = ['plumagem', 'pelagem', 'orelhas', 'corAlien', 'modeloAlien', 'corRobo', 'modeloRobo'];
// nome da "cor" de cada personagem no editor
export function rotuloCor(tipo) { return { alien: 'Cor do macacão', robo: 'Cor das luzes' }[tipo] || 'Cor do lenço'; }
// partes que aparecem em cada personagem
export function partesDe(look) { return [...partesDoCorpo(look), 'comemora', 'frase']; }
function partesDoCorpo(look) {
  const t = normalizar(look).tipo || 'pessoa';
  if (t === 'pessoa') return PARTES.filter(([k]) => !SO_BICHO.includes(k) && k !== 'comemora' && k !== 'frase').map(([k]) => k);
  if (t === 'passaro') return ['tipo', 'plumagem', ...PARTES_BICHO.slice(1)];
  if (t === 'gato') return ['tipo', 'pelagem', ...PARTES_BICHO.slice(1)];
  if (t === 'maltes') return ['tipo', 'orelhas', ...PARTES_BICHO.slice(1)];
  // alien e robô têm olhos próprios (vêm do modelo)
  if (t === 'alien') return ['tipo', 'corAlien', 'modeloAlien', 'acessorio', 'corRoupa', 'pescoco', 'chapeu', 'corChapeu', 'fundo'];
  if (t === 'robo') return ['tipo', 'corRobo', 'modeloRobo', 'acessorio', 'corRoupa', 'pescoco', 'chapeu', 'corChapeu', 'fundo'];
  return PARTES_BICHO;
}
// looks antigos guardavam cada pássaro como um personagem separado
// e o "acessório" antigo, que misturava rosto, pescoço e bochecha, vira 3 lugares separados
const ERA_PESCOCO = ['sininho', 'gravata', 'cachecol', 'perolas', 'medalha'], ERA_BOCHECHA = ['sardas', 'bochechas'];
export function normalizar(look = {}) {
  let L = look || {};
  if (['sanhaco', 'maritaca', 'sabia'].includes(L.tipo)) L = { ...L, tipo: 'passaro', plumagem: L.tipo };
  if (L.pescoco === undefined || L.bochecha === undefined) {
    L = { ...L };
    const bicho = !!L.tipo && !['pessoa', 'alien', 'robo'].includes(L.tipo); // alien e robô nunca tiveram lencinho
    if (L.pescoco === undefined) {
      if (ERA_PESCOCO.includes(L.acessorio)) { L.pescoco = L.acessorio; L.acessorio = 'nada'; }
      else L.pescoco = bicho ? 'lenco' : 'nada';
    }
    if (L.bochecha === undefined) {
      if (ERA_BOCHECHA.includes(L.acessorio)) { L.bochecha = L.acessorio; L.acessorio = 'nada'; }
      else L.bochecha = 'nada';
    }
  }
  return L;
}
export const ehBicho = look => !!look && !!look.tipo && normalizar(look).tipo !== 'pessoa';

export const CONQUISTAS = {
  vitoria: 'Vencer uma partida com 2+ jogadores',
  longa: 'Achar uma palavra de 8 letras ou mais',
  j_palhetada: 'Terminar uma música na Palhetada',
  j_rasante: 'Terminar uma partida no Rasante',
  j_torre: 'Terminar uma partida na Torre Bamba',
  j_corrida: 'Terminar uma corrida no Pé na Tábua',
  exclusivas: 'Achar 10 palavras exclusivas numa partida',
  maratona: 'Jogar 30 partidas',
  platina: 'Ganhar todos os troféus',
};

export function lookPadrao() {
  const r = a => a.filter(x => !x.lvl && !x.ach)[Math.floor(Math.random() * a.filter(x => !x.lvl && !x.ach).length)].id;
  return {
    tipo: 'pessoa', barba: 'nada', comemora: 'pulinho', frase: 'ganhei', plumagem: 'sanhaco', pelagem: 'laranja', orelhas: 'medias', corAlien: 'verde', modeloAlien: 'antenas', corRobo: 'prata', modeloRobo: 'quadrado', 
    pele: r(CATALOGO.pele), cabelo: r(CATALOGO.cabelo), corCabelo: r(CATALOGO.corCabelo), olhos: 'normal', boca: 'sorriso',
    roupa: 'camiseta', corRoupa: r(CATALOGO.corRoupa), chapeu: 'nada', acessorio: 'nada', fundo: r(CATALOGO.fundo),
    corOlhos: 'preto', corBarba: 'auto', corChapeu: 'auto', pescoco: 'nada', bochecha: 'nada',
  };
}

export function liberado(item, nivel, ach = {}) {
  if (item.ach) return !!ach[item.ach];
  return nivel >= (item.lvl || 1);
}

const pega = (parte, id) => CATALOGO[parte].find(x => x.id === id) || CATALOGO[parte][0];

let uid = 0;
// ---------- estilo "adesivo" ----------
// Pessoa, alien e robô: contorno escuro em cada parte + borda branca de figurinha em volta.
// Gato e passarinho: só a borda (escura por dentro, branca por fora) em volta da silhueta.
// Maltesinha, Carmelinha e Drácula continuam desenhados como antes.
const LINHA = '#2a1e3a', LW = 2.2;
const ADESIVO = ['pessoa', 'alien', 'robo', 'gato', 'passaro'];
const COM_CARETA = ['pessoa', 'alien', 'robo'];
const hexOk = c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c);
const mix = (a, b, t) => {
  if (!hexOk(a)) return a;
  const A = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), B = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
const sombraDe = c => hexOk(c) ? mix(c, '#1a1030', 0.2) : 'rgba(26,16,48,.25)';
const P = (d, fill, x = '') => `<path d="${d}" fill="${fill}" stroke="${LINHA}" stroke-width="${LW}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const E = (cx, cy, rx, ry, fill, x = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${LINHA}" stroke-width="${LW}" ${x}/>`;
const traco = (d, cor, w = 2.6, x = '') => `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const TINTA = '#24183f';

function filtros(k) {
  return `<filter id="${k}b" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.6" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feMerge><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="${k}bb" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="1.2" result="d1"/><feFlood flood-color="${LINHA}"/><feComposite in2="d1" operator="in" result="e"/><feMorphology in="SourceAlpha" operator="dilate" radius="3.6" result="d2"/><feFlood flood-color="#fff"/><feComposite in2="d2" operator="in" result="w"/><feMerge><feMergeNode in="w"/><feMergeNode in="e"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
}

// Desenha o boneco. Retorna uma string <svg>.
// opts.semFundo: sem o círculo de fundo. opts.expr: 'neutro' | 'feliz' | 'bravo' | 'surpreso' | 'triste' (pessoa, alien e robô).
export function avatarSVG(look = {}, tam = 64, opts = {}) {
  const L = { ...BASE, ...normalizar(look) };
  const k = 'a' + (++uid);
  const ex = EXPRESSOES.includes(opts.expr) ? opts.expr : 'neutro';
  const pele = pega('pele', L.pele).cor;
  const cab = pega('corCabelo', L.corCabelo).cor.replace('#arco', '#' + k + 'arco');
  const roupa = pega('corRoupa', L.corRoupa).cor;
  const fundo = pega('fundo', L.fundo).cor;
  const s = [];
  s.push(`<defs><linearGradient id="${k}arco" x1="0" x2="1"><stop offset="0" stop-color="#ff5fa2"/><stop offset=".33" stop-color="#ffd23f"/><stop offset=".66" stop-color="#2fd47a"/><stop offset="1" stop-color="#36b6ff"/></linearGradient>
    <clipPath id="${k}c"><circle cx="50" cy="50" r="50"/></clipPath>${filtros(k)}</defs>`);
  if (!opts.semFundo) s.push(`<circle cx="50" cy="50" r="50" fill="${fundo}"/>`);
  s.push(`<g clip-path="url(#${k}c)">`);
  if (!opts.semFundo) s.push(padraoFundo(L.fundo));

  const t = L.tipo;
  const filtro = ADESIVO.includes(t) ? ` filter="url(#${k}${COM_CARETA.includes(t) ? 'b' : 'bb'})"` : '';
  s.push(`<g${filtro}>`);
  if (t === 'pessoa') s.push(desenharPessoa(L, { pele, cab, roupa, ex, k }));
  else if (t === 'alien') s.push(desenharAlien(L, roupa, ex) + enfeites(L, roupa, cab, true));
  else if (t === 'robo') s.push(desenharRobo(L, roupa, ex) + enfeites(L, roupa, cab, true));
  else s.push(desenharBichoCompleto(L, roupa, cab));
  s.push('</g></g>');
  return `<svg class="boneco av-${t}" viewBox="0 0 100 100" width="${tam}" height="${tam}" role="img" aria-label="avatar">${s.join('')}</svg>`;
}

// Só o fundo (cor + desenho), pra quem mostra o boneco por cima de um fundo próprio (ex.: o portal)
export function fundoSVG(look = {}, tam = 100) {
  const L = { ...BASE, ...normalizar(look) }, k = 'f' + (++uid);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${tam}" height="${tam}"><defs><clipPath id="${k}c"><circle cx="50" cy="50" r="50"/></clipPath></defs><circle cx="50" cy="50" r="50" fill="${pega('fundo', L.fundo).cor}"/><g clip-path="url(#${k}c)">${padraoFundo(L.fundo)}</g></svg>`;
}

// ---------- bichinhos (desenho de antes; gato e passarinho ganham só a borda de figurinha) ----------
function desenharBichoCompleto(L, roupa, cab) {
  const esc = '#2b1d5c', s = [desenharBicho(L, roupa)];
  s.push(`<g class="av-olhos">${OLHOS_ANTIGOS(esc)[L.olhos] || ''}</g>`);
  if (L.acessorio !== 'escuros') s.push(`<ellipse cx="35" cy="56" rx="4" ry="2.4" fill="#ff7e9e" opacity=".45"/><ellipse cx="65" cy="56" rx="4" ry="2.4" fill="#ff7e9e" opacity=".45"/>`);
  s.push(`<g class="av-boca">${focinho(L)}</g>`);
  s.push(bochechaSVG(L.bochecha));
  s.push(rostoSVG(L, roupa, cab));
  s.push(chapeuSVG(L, roupa, cab));
  return s.join('');
}
const OLHOS_ANTIGOS = esc => ({
  normal: `<circle cx="41" cy="48" r="3.2" fill="${esc}"/><circle cx="59" cy="48" r="3.2" fill="${esc}"/><circle cx="42" cy="47" r="1" fill="#fff"/><circle cx="60" cy="47" r="1" fill="#fff"/>`,
  feliz: `<path d="M37 49 Q41 44 45 49 M55 49 Q59 44 63 49" fill="none" stroke="${esc}" stroke-width="2.6" stroke-linecap="round"/>`,
  piscando: `<circle cx="41" cy="48" r="3.2" fill="${esc}"/><path d="M55 48 Q59 51 63 48" fill="none" stroke="${esc}" stroke-width="2.6" stroke-linecap="round"/>`,
  sono: `<path d="M37 49 H45 M55 49 H63" stroke="${esc}" stroke-width="2.6" stroke-linecap="round"/>`,
  brilho: `<circle cx="41" cy="48" r="4.6" fill="${esc}"/><circle cx="59" cy="48" r="4.6" fill="${esc}"/><circle cx="42.6" cy="46.4" r="1.8" fill="#fff"/><circle cx="60.6" cy="46.4" r="1.8" fill="#fff"/><circle cx="39.6" cy="49.6" r=".9" fill="#fff"/><circle cx="57.6" cy="49.6" r=".9" fill="#fff"/>`,
  estrela: [41, 59].map(x => `<path transform="translate(${x} 48) scale(.55)" d="M0 -9 L2.6 -3 9 -2.8 4 1.6 5.6 8 0 4.4 -5.6 8 -4 1.6 -9 -2.8 -2.6 -3Z" fill="#ffc400" stroke="${esc}" stroke-width="1.4"/>`).join(''),
  coracao: [41, 59].map(x => `<path transform="translate(${x} 48) scale(.5)" d="M0 7 C-12 -1 -7 -10 0 -4 C7 -10 12 -1 0 7Z" fill="#ff3d7f"/>`).join(''),
});

// ---------- pessoa ----------
// cabelo de trás
function cabeloAtras(id, cab) {
  return {
    chanel: P('M25 44 Q23 66 31 70 L69 70 Q77 66 75 44 Z', cab),
    franja: P('M24 44 Q21 80 30 93 L70 93 Q79 80 76 44 Z', cab),
    lado: P('M25 44 Q24 64 30 68 L70 68 Q76 64 75 44 Z', cab),
    trancas: `<g fill="${cab}" stroke="${LINHA}" stroke-width="1.8">${[52, 60, 68, 76, 84].map(y => `<circle cx="23" cy="${y}" r="5"/><circle cx="77" cy="${y}" r="5"/>`).join('')}</g>`,
    dreads: `<g stroke-linecap="round">${[[24, 78], [30, 84], [70, 84], [76, 78], [36, 88], [64, 88]].map(([x, y]) => `<path d="M${x} 40 L${x} ${y}" stroke="${LINHA}" stroke-width="8.6"/><path d="M${x} 40 L${x} ${y}" stroke="${cab}" stroke-width="5"/>`).join('')}</g>`,
    longo: P('M23 44 Q19 70 24 88 Q30 97 40 92 L60 92 Q70 97 76 88 Q81 70 77 44 Q76 26 50 24 Q24 26 23 44Z', cab),
    rabo: P('M70 40 Q94 50 82 82 Q78 68 70 60 Z', cab),
    chiquinha: P('M16 56 Q12 72 18 80 Q22 70 22 58Z M84 56 Q88 72 82 80 Q78 70 78 58Z', cab) + E(20, 50, 9, 9, cab) + E(80, 50, 9, 9, cab),
    blackpower: E(50, 38, 31, 31, cab),
    cacheado: `<g fill="${cab}" stroke="${LINHA}" stroke-width="1.8"><circle cx="27" cy="46" r="8"/><circle cx="73" cy="46" r="8"/><circle cx="26" cy="58" r="7"/><circle cx="74" cy="58" r="7"/></g>`,
    ondulado: P('M24 44 Q20 56 24 64 Q20 72 26 78 Q30 84 38 80 L62 80 Q70 84 74 78 Q80 72 76 64 Q80 56 76 44 Z', cab),
    coquealto: '',
    meiolongo: P('M24 44 Q20 68 23 88 L29 82 L33 93 L39 85 L44 94 L50 86 L56 94 L61 85 L67 93 L71 82 L77 88 Q80 68 76 44 Z', cab),
    ladolongo: P('M24 44 Q20 68 23 86 L29 80 L33 91 L39 83 L44 92 L50 84 L56 92 L61 83 L67 91 L71 80 L77 86 Q80 68 76 44 Z', cab),
  }[id] || '';
}
// cabelo da frente (+ mechas e brilho, pra dar volume)
function cabeloFrente(id, cab) {
  const esc = sombraDe(cab), d = {
    chanel: 'M26 46 Q26 20 50 20 Q74 20 74 46 Q72 37 66 35 L34 35 Q28 37 26 46Z',
    franja: 'M26 44 Q26 19 50 19 Q74 19 74 44 L70 38 Q60 39.5 50 38.5 Q40 39.5 30 38Z',
    raspado: '',
    topete: 'M28 40 Q26 22 44 18 Q62 9 72 25 Q74 32 73 40 Q66 30 52 31 Q38 30 28 40Z',
    lado: 'M26 46 Q24 20 50 20 Q76 20 74 40 Q60 31 45 34 Q34 40 30 52Z',
    trancas: 'M27 44 Q28 20 50 21 Q72 20 73 44 Q66 30 50 32 Q34 30 27 44Z',
    dreads: 'M27 44 Q28 20 50 21 Q72 20 73 44 Q62 31 50 33 Q38 31 27 44Z',
    curto: 'M25.5 47 Q24 21 50 19.5 Q77 20 74.5 47 Q72 37 66 33 Q58 37.5 46 35 Q40 34 36 31 Q30 36 25.5 47Z',
    longo: 'M24.5 50 Q23 20 50 19.5 Q77 20 75.5 50 Q73 37 64 31 Q56 38 40 39 Q30 41 24.5 50Z',
    rabo: 'M27 44 Q28 20 50 21 Q72 20 73 44 Q60 30 40 32 Q32 36 27 44Z',
    espetado: 'M27 42 L28 26 L35 32 L38 18 L45 28 L50 14 L55 28 L62 18 L65 32 L72 26 L73 42 Q62 32 50 33 Q38 32 27 42Z',
    chiquinha: 'M27 44 Q28 20 50 21 Q72 20 73 44 Q66 30 50 32 Q34 30 27 44Z',
    coque: 'M27 44 Q28 20 50 21 Q72 20 73 44 Q64 30 50 31 Q36 30 27 44Z',
    blackpower: 'M27 42 Q30 30 50 30 Q70 30 73 42 Q60 35 50 36 Q40 35 27 42Z',
    moicano: 'M44 34 Q42 12 50 6 Q58 12 56 34 Q50 30 44 34Z',
    ondulado: 'M25 48 Q22 22 50 20 Q78 22 75 48 Q72 40 68 36 Q64 40 58 36 Q52 40 46 36 Q40 40 34 36 Q28 40 25 48Z',
    repicado: 'M26 46 Q24 22 50 19 Q76 22 74 46 L70 38 L66 42 L62 35 L56 40 L50 34 L44 40 L38 35 L34 42 L30 38Z',
    coquealto: 'M27 44 Q28 21 50 21 Q72 21 73 44 Q66 33 50 33 Q34 33 27 44Z',
    riscameio: PONTAS.meio,
    meiolongo: PONTAS.meio,
    riscalado: PONTAS.lado,
    ladolongo: PONTAS.lado,
  }[id];
  let s = '';
  if (id === 'coque') s += E(50, 16, 9, 9, cab);
  if (id === 'coquealto') s += E(50, 13, 10, 8, cab) + `<path d="M43 18 Q50 22 57 18" fill="none" stroke="${esc}" stroke-width="1.6"/>`;
  if (id === 'cacheado') {
    s += `<g fill="${cab}" stroke="${LINHA}" stroke-width="1.8">${[[29, 41, 6], [71, 40, 6], [32, 34, 8], [66, 31, 8], [42, 26, 9], [55, 25, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
    s += `<g fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".45">${[[40, 22], [53, 21], [64, 27], [30, 31]].map(([x, y]) => `<path d="M${x} ${y} q2.4 -1.6 4.6 0"/>`).join('')}</g>`;
    return s;
  }
  if (id === 'careca') return `<path d="M34 28 Q42 23 48 24" stroke="#fff" stroke-width="2.4" opacity=".55" fill="none" stroke-linecap="round"/>`;
  if (id === 'raspado') return `<path d="M27 42 Q28 21 50 21 Q72 21 73 42 Q62 33 50 33 Q38 33 27 42Z" fill="${cab}" opacity=".55"/>`;
  if (!d) return s;
  s += P(d, cab);
  // mechas (risquinhos mais escuros) e brilho (arco claro no alto)
  const mechas = {
    curto: 'M46 35 Q52 29 58 26 M38 31 Q42 27 46 25',
    longo: 'M64 31 Q56 36 48 37 M60 26 Q52 31 42 33',
    lado: 'M45 34 Q54 28 64 26 M36 40 Q40 32 48 28',
    chanel: 'M40 35 Q42 28 46 24 M60 35 Q58 28 54 24',
    franja: 'M40 38.5 Q41 32 44 27 M60 38.5 Q59 32 56 27 M50 38.5 L50 30',
    topete: 'M44 21 Q54 18 64 22 M40 28 Q50 24 60 27',
    rabo: 'M40 32 Q48 27 58 25',
    chiquinha: 'M50 22 L50 32', coque: 'M50 22 L50 31', trancas: '',
    ondulado: 'M34 36 Q36 30 40 26 M58 36 Q60 30 64 27',
    repicado: 'M44 40 Q46 32 50 26 M56 40 Q56 33 58 27',
    coquealto: 'M38 31 Q44 26 50 25 M62 31 Q56 26 50 25',
    espetado: '', blackpower: '', moicano: 'M50 10 L50 30', dreads: '',
    riscameio: 'M50 24 Q44 26 38 34 M50 24 Q56 26 62 34 M46 23 Q36 26 31 38 M54 23 Q64 26 69 38',
    meiolongo: 'M50 24 Q44 26 38 34 M50 24 Q56 26 62 34 M46 23 Q36 26 31 38 M54 23 Q64 26 69 38',
    riscalado: 'M41 21.5 Q34 25 31 36 M43 22 Q52 25 58 32 M45 21.5 Q58 22 66 33',
    ladolongo: 'M41 21.5 Q34 25 31 36 M43 22 Q52 25 58 32 M45 21.5 Q58 22 66 33',
  }[id];
  if (mechas) s += traco(mechas, esc, 1.5);
  if (id === 'riscameio' || id === 'meiolongo') s += traco('M50 21.5 L50 25.5', LINHA, 1.6) + traco('M35 26 Q40 22.5 46 22', '#fff', 2, 'opacity=".42"') + traco('M54 22 Q60 22.5 65 26', '#fff', 2, 'opacity=".42"');
  else if (id === 'riscalado' || id === 'ladolongo') s += traco('M41 21 Q42 24 42 27', LINHA, 1.6) + traco('M47 22 Q56 21.4 64 25', '#fff', 2.2, 'opacity=".42"');
  else if (!['moicano', 'espetado'].includes(id)) s += traco('M37 25.5 Q44 22 53 22.4', '#fff', 2.2, 'opacity=".42"');
  if (id === 'trancas') s += traco('M50 21 L50 32', 'rgba(255,255,255,.45)', 1.5);
  if (id === 'dreads') s += `<g stroke-linecap="round">${[[36, 24, 33, 38], [50, 21, 50, 34], [64, 24, 67, 38]].map(([a, b, c, d2]) => `<path d="M${a} ${b} L${c} ${d2}" stroke="${LINHA}" stroke-width="8"/><path d="M${a} ${b} L${c} ${d2}" stroke="${cab}" stroke-width="4.6"/>`).join('')}</g>`;
  return s;
}
const SEM_FRANJA = ['careca', 'raspado', 'moicano', 'blackpower', 'espetado'];
// penteados repartidos (no meio / de lado), com pontinhas na franja
const PONTAS = { meio: 'M50 21 Q28 18 25 42 L27.5 51 L30 42.5 L32.5 47.5 L35.5 38.5 L39 43.5 L42.5 34 Q47 28.5 50 25 Q53 28.5 57.5 34 L61 43.5 L64.5 38.5 L67.5 47.5 L70 42.5 L72.5 51 L75 42 Q72 18 50 21Z', lado: 'M41 20.5 Q25 21 25 43 L27.5 51 L29.5 42 Q31.5 35 37 29.5 Q36.5 34 37.5 38 L42 33 L44.5 39.5 L49.5 33 L53 39 L58 32.5 L61.5 39 L66 33.5 L69.5 41 L72.5 37 L75 46 Q77 21 56 19.6 Q47 19 41 20.5Z' };
const PONTA_DE = { riscameio: 'meio', meiolongo: 'meio', riscalado: 'lado', ladolongo: 'lado' };

// olhos (estilo + cor + expressão)
function olhosPessoa(L, ex, pele) {
  const iris = L.corOlhos && L.corOlhos !== 'preto' ? pega('corOlhos', L.corOlhos).cor : null;
  let est = L.olhos;
  const especial = est === 'estrela' || est === 'coracao';
  if (ex !== 'neutro' && !especial) est = ex === 'feliz' ? 'feliz' : ex === 'surpreso' ? 'grande' : 'normal';
  const y = 48, xs = [41, 59];
  const olho = (x, rx = 4.1, ry = 5, extra = false) => iris
    ? `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${TINTA}"/><ellipse cx="${x}" cy="${y + 0.5}" rx="${rx * 0.72}" ry="${ry * 0.74}" fill="${iris}"/><ellipse cx="${x}" cy="${y + 0.6}" rx="${rx * 0.36}" ry="${ry * 0.4}" fill="${TINTA}"/>
       <circle cx="${x - rx * 0.32}" cy="${y - ry * 0.36}" r="${rx * 0.34}" fill="#fff"/><circle cx="${x + rx * 0.38}" cy="${y + ry * 0.36}" r="${rx * 0.17}" fill="#fff"/>${extra ? `<circle cx="${x - rx * 0.5}" cy="${y + ry * 0.3}" r=".8" fill="#fff"/>` : ''}`
    : `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${TINTA}"/><circle cx="${x - rx * 0.32}" cy="${y - ry * 0.36}" r="${rx * 0.38}" fill="#fff"/><circle cx="${x + rx * 0.38}" cy="${y + ry * 0.38}" r="${rx * 0.18}" fill="#fff"/>${extra ? `<circle cx="${x - rx * 0.45}" cy="${y + ry * 0.35}" r=".9" fill="#fff"/>` : ''}`;
  const arco = x => traco(`M${x - 4.6} ${y + 1} Q${x} ${y - 5} ${x + 4.6} ${y + 1}`, TINTA, 3);
  let s;
  if (est === 'feliz') s = xs.map(arco).join('');
  else if (est === 'piscando') s = olho(41) + traco(`M54.4 ${y} Q59 ${y + 3.6} 63.6 ${y}`, TINTA, 3);
  else if (est === 'brilho') s = xs.map(x => olho(x, 4.8, 5.6, true)).join('') + `<g fill="#fff"><path d="M33 41 l.8 2 2 .8 -2 .8 -.8 2 -.8 -2 -2 -.8 2 -.8z"/><path d="M67 41 l.8 2 2 .8 -2 .8 -.8 2 -.8 -2 -2 -.8 2 -.8z"/></g>`;
  else if (est === 'grande') s = xs.map(x => olho(x, 4.8, 5.8, true)).join('');
  else if (est === 'estrela') s = xs.map(x => `<path transform="translate(${x} ${y}) scale(.7)" d="M0 -9 L2.6 -3 9 -2.8 4 1.6 5.6 8 0 4.4 -5.6 8 -4 1.6 -9 -2.8 -2.6 -3Z" fill="#ffc400" stroke="${TINTA}" stroke-width="1.6"/>`).join('');
  else if (est === 'coracao') s = xs.map(x => `<path transform="translate(${x} ${y}) scale(.64)" d="M0 7 C-12 -1 -7 -10 0 -4 C7 -10 12 -1 0 7Z" fill="#ff3d7f" stroke="${TINTA}" stroke-width="1.4"/>`).join('');
  else s = xs.map(x => olho(x)).join('');
  // pálpebras: sono (as duas retas), bravo (inclinadas pra dentro), triste (pra fora)
  const pal = (x, modo) => {
    const l = x - 6, r = x + 6, top = y - 8;
    const alto = y - 4.2, baixo = modo === 'sono' ? y - 0.6 : y - 0.4;
    let yl = alto, yr = alto;
    if (modo === 'sono') { yl = yr = baixo; }
    else { const dentro = modo === 'bravo'; const ladoBaixoDir = (x < 50) === dentro; if (ladoBaixoDir) yr = baixo; else yl = baixo; }
    return `<path d="M${l} ${top} L${r} ${top} L${r} ${yr} L${l} ${yl}Z" fill="${pele}"/>` + traco(`M${l + 0.8} ${yl} L${r - 0.8} ${yr}`, TINTA, 2);
  };
  if (!especial && est !== 'feliz') {
    if (ex === 'bravo' || ex === 'triste') s += xs.map(x => pal(x, ex)).join('');
    else if (est === 'sono' && ex === 'neutro') s += xs.map(x => pal(x, 'sono')).join('');
  }
  if (ex === 'triste' && !especial) s += `<path d="M62 54 q-1.8 3.2 0 4.8 q1.8 -1.6 0 -4.8Z" fill="#8fd3ff" stroke="#3d8cc4" stroke-width=".8"/>`;
  return s;
}
// sobrancelhas: são elas que fazem a careta
function sobrancelhas(ex, cor, dy = 0, w = 2.8) {
  const y = 38.5 + dy;
  const d = {
    neutro: [`M35.5 ${y + 0.6} Q41 ${y - 2} 46.5 ${y + 0.2}`, `M53.5 ${y + 0.2} Q59 ${y - 2} 64.5 ${y + 0.6}`],
    feliz: [`M35.5 ${y - 0.6} Q41 ${y - 3.6} 46.5 ${y - 1}`, `M53.5 ${y - 1} Q59 ${y - 3.6} 64.5 ${y - 0.6}`],
    bravo: [`M35.5 ${y - 2.2} Q41.5 ${y - 1} 46.5 ${y + 2.8}`, `M53.5 ${y + 2.8} Q58.5 ${y - 1} 64.5 ${y - 2.2}`],
    surpreso: [`M35.5 ${y - 2.4} Q41 ${y - 6.4} 46.5 ${y - 3}`, `M53.5 ${y - 3} Q59 ${y - 6.4} 64.5 ${y - 2.4}`],
    triste: [`M35.5 ${y + 1.6} Q41.5 ${y + 0.4} 46.5 ${y - 2.8}`, `M53.5 ${y - 2.8} Q58.5 ${y + 0.4} 64.5 ${y + 1.6}`],
  }[ex];
  return d.map(p => traco(p, cor, w)).join('');
}
// boca escolhida (cara normal) ou a da expressão
function bocaSVG(id, ex, cx = 50, cy = 59, e = 1) {
  const T = (x, y) => `${(cx + x * e).toFixed(2)} ${(cy + y * e).toFixed(2)}`, sw = 2.6;
  if (ex === 'neutro') return {
    sorriso: traco(`M${T(-6, -1)} Q${T(0, 5)} ${T(6, -1)}`, TINTA, sw),
    risada: `<path d="M${T(-7, -2)} Q${T(0, -0.6)} ${T(7, -2)} Q${T(6, 8)} ${T(0, 8.4)} Q${T(-6, 8)} ${T(-7, -2)}Z" fill="${TINTA}"/><path d="M${T(-3.6, 5.2)} Q${T(0, 2.4)} ${T(3.6, 5.2)} Q${T(0, 8.2)} ${T(-3.6, 5.2)}Z" fill="#ff6f8e"/>`,
    o: `<ellipse cx="${cx}" cy="${cy + 1.4 * e}" rx="${3.2 * e}" ry="${3.9 * e}" fill="${TINTA}"/>`,
    lingua: traco(`M${T(-6, -1)} Q${T(0, 4.4)} ${T(6, -1)}`, TINTA, sw) + `<path d="M${T(-2, 1.6)} Q${T(0.6, 9)} ${T(3.2, 1.4)}Z" fill="#ff5f7e" stroke="${TINTA}" stroke-width="1.2"/>`,
    dentuco: `<path d="M${T(-6.5, -1.6)} Q${T(0, 6.4)} ${T(6.5, -1.6)}Z" fill="${TINTA}"/><rect x="${cx - 2.8 * e}" y="${cy - 1.2 * e}" width="${5.6 * e}" height="${4.4 * e}" rx="1" fill="#fff"/>`,
    gato: traco(`M${T(-6.5, -1)} Q${T(-3.2, 2.6)} ${T(0, -1)} Q${T(3.2, 2.6)} ${T(6.5, -1)}`, TINTA, sw),
  }[id] || '';
  return {
    feliz: `<path d="M${T(-7, -2)} Q${T(0, -0.6)} ${T(7, -2)} Q${T(6, 8)} ${T(0, 8.4)} Q${T(-6, 8)} ${T(-7, -2)}Z" fill="${TINTA}"/><path d="M${T(-3.6, 5.2)} Q${T(0, 2.4)} ${T(3.6, 5.2)} Q${T(0, 8.2)} ${T(-3.6, 5.2)}Z" fill="#ff6f8e"/><path d="M${T(-5, -1.2)} L${T(5, -1.2)} L${T(4.4, 0.8)} L${T(-4.4, 0.8)}Z" fill="#fff"/>`,
    bravo: traco(`M${T(-6, 2)} Q${T(-3, -1.2)} ${T(0, 0.6)} Q${T(3, -1.2)} ${T(6, 2)}`, TINTA, sw),
    surpreso: `<ellipse cx="${cx}" cy="${cy + 1.5 * e}" rx="${3.4 * e}" ry="${4.4 * e}" fill="${TINTA}"/><ellipse cx="${cx}" cy="${cy + 3.4 * e}" rx="${2 * e}" ry="${1.6 * e}" fill="#ff6f8e"/>`,
    triste: traco(`M${T(-5.5, 3)} Q${T(0, -2.4)} ${T(5.5, 3)}`, TINTA, sw),
  }[ex];
}
function barbaSVG(id, cor) {
  return {
    bigodinho: traco('M42 56.4 Q46 53.6 50 55.2 Q54 53.6 58 56.4', cor, 2.4),
    curta: `<path d="M29 50 Q29 74 50 76 Q71 74 71 50 Q66 62 58 60 Q50 57 42 60 Q34 62 29 50Z" fill="${cor}" opacity=".35"/>`,
    cavanhaque: P('M44 62 Q50 60 56 62 Q57 72 50 75 Q43 72 44 62Z', cor) + traco('M42 56.4 Q46 53.6 50 55.2 Q54 53.6 58 56.4', cor, 2.6),
    costeletas: P('M26.5 42 L31.5 42 L31.5 60 Q28 60 26.5 55Z M73.5 42 L68.5 42 L68.5 60 Q72 60 73.5 55Z', cor),
    cheia: P('M27.5 46 Q28 77 50 79 Q72 77 72.5 46 Q67 62 58 59 Q50 56 42 59 Q33 62 27.5 46Z', cor),
    lenhador: P('M26 44 Q24 86 50 90 Q76 86 74 44 Q68 62 58 59 Q50 56 42 59 Q32 62 26 44Z', cor) + traco('M40 72 Q42 80 46 84 M60 72 Q58 80 54 84', sombraDe(cor), 1.4),
  }[id] || '';
}
function roupaSVG(id, cor) {
  const s = [];
  if (id === 'heroi') s.push(P('M20 104 Q12 80 32 76 L68 76 Q88 80 80 104Z', '#e8455b'));
  s.push(P('M16 104 Q17 78 36 74.5 Q50 72 64 74.5 Q83 78 84 104Z', id === 'astronauta' ? '#eef1f7' : cor));
  s.push(`<path d="M36 74.5 Q50 72 64 74.5 Q60 80 50 81 Q40 80 36 74.5Z" fill="${sombraDe(id === 'astronauta' ? '#eef1f7' : cor)}"/>`);
  if (id === 'camiseta') s.push(traco('M41 75.4 Q50 81 59 75.4', mix(cor, '#ffffff', .5), 2.4));
  if (id === 'listrada') s.push(`<g stroke="#fff" stroke-width="3.4" opacity=".75"><path d="M19 87 H81"/><path d="M18 96 H82"/></g>`);
  if (id === 'moletom') s.push(traco('M38 76 Q50 88 62 76', 'rgba(0,0,0,.28)', 3) + traco('M45 82 v8 M55 82 v8', '#fff', 2));
  if (id === 'vestido') s.push(P('M38 74.6 Q50 86 62 74.6', '#fff', 'stroke-width="1.6"') + `<circle cx="50" cy="91" r="2.4" fill="#fff"/><circle cx="50" cy="98" r="2.4" fill="#fff"/>`);
  if (id === 'macacao') s.push(P('M34 86 h32 v18 h-32Z', '#3f6fd8') + traco('M36 76 L38 88 M64 76 L62 88', '#3f6fd8', 4) + `<circle cx="38" cy="88" r="2" fill="#ffd23f"/><circle cx="62" cy="88" r="2" fill="#ffd23f"/>`);
  if (id === 'smoking') s.push(P('M42 75 L50 102 L58 75 Q50 78 42 75Z', '#fff', 'stroke-width="1.6"') + P('M44 80 L50 83 L44 86Z M56 80 L50 83 L56 86Z', '#e8455b', 'stroke-width="1.2"'));
  if (id === 'heroi') s.push(P('M50 84 l3 6 h6 l-5 4 2 6 -6 -4 -6 4 2 -6 -5 -4 h6z', '#ffd23f', 'stroke-width="1.4"'));
  if (id === 'astronauta') s.push(P('M40 85 h20 v10 h-20Z', cor, 'stroke-width="1.6"') + `<circle cx="45" cy="90" r="2" fill="#fff"/><circle cx="55" cy="90" r="2" fill="#e8455b"/>`);
  return s.join('');
}
function desenharPessoa(L, { pele, cab, roupa, ex, k }) {
  const s = [];
  const corB = L.corBarba && L.corBarba !== 'auto' ? pega('corBarba', L.corBarba).cor : cab;
  s.push(cabeloAtras(L.cabelo, cab));
  s.push(roupaSVG(L.roupa, roupa));
  // pescoço, orelhas e cabeça
  s.push(P('M43.5 62 L56.5 62 L56.5 76 Q50 79 43.5 76Z', pele));
  s.push(`<path d="M44.6 64 L55.4 64 L55.4 70 Q50 73 44.6 70Z" fill="${sombraDe(pele)}"/>`);
  s.push(E(26.5, 50, 5, 6.2, pele), E(73.5, 50, 5, 6.2, pele));
  s.push(`<ellipse cx="26.8" cy="50.4" rx="2.2" ry="3.2" fill="${sombraDe(pele)}"/><ellipse cx="73.2" cy="50.4" rx="2.2" ry="3.2" fill="${sombraDe(pele)}"/>`);
  s.push(P('M50 22 C64 22 73.5 32 73.5 46 C73.5 61 63 70.5 50 70.5 C37 70.5 26.5 61 26.5 46 C26.5 32 36 22 50 22Z', pele));
  // sombra do cabelo na testa
  if (PONTA_DE[L.cabelo]) s.push(`<path d="${PONTAS[PONTA_DE[L.cabelo]]}" transform="translate(0 2.8)" fill="${sombraDe(pele)}" opacity=".8"/>`);
  else if (!SEM_FRANJA.includes(L.cabelo)) s.push(`<path d="M28 44 Q30 34 50 35 Q70 34 72 44 Q66 38.5 50 39 Q34 38.5 28 44Z" fill="${sombraDe(pele)}" opacity=".8"/>`);
  if (L.acessorio !== 'escuros') s.push(`<ellipse cx="34" cy="56.5" rx="4.2" ry="2.5" fill="#ff7e9e" opacity=".5"/><ellipse cx="66" cy="56.5" rx="4.2" ry="2.5" fill="#ff7e9e" opacity=".5"/>`);
  s.push(bochechaSVG(L.bochecha));
  s.push(`<g class="av-olhos">${olhosPessoa(L, ex, pele)}</g>`);
  s.push(barbaSVG(L.barba, corB));
  s.push(`<g class="av-boca">${bocaSVG(L.boca, ex, 50, 59.5)}</g>`);
  s.push(cabeloFrente(L.cabelo, cab));
  const corSob = hexOk(L.cabelo === 'careca' ? corB : cab) ? mix(L.cabelo === 'careca' ? corB : cab, '#24183f', 0.3) : '#4a2c1c';
  s.push(sobrancelhas(ex, corSob));
  s.push(rostoSVG(L, roupa, corB));
  s.push(pescocoSVG(L, roupa));
  s.push(chapeuSVG(L, roupa, cab));
  if (L.roupa === 'astronauta') s.push(`<circle cx="50" cy="46" r="31" fill="rgba(180,220,255,.22)" stroke="#dfe6f2" stroke-width="3"/><path d="M33 28 Q40 22 48 21" stroke="#fff" stroke-width="3" fill="none" opacity=".8" stroke-linecap="round"/>`);
  return s.join('');
}

// ---------- enfeites que valem pra todo mundo ----------
function bochechaSVG(id) {
  return {
    sardas: `<g fill="#b8734a" opacity=".7"><circle cx="36" cy="53" r="1"/><circle cx="39" cy="55" r="1"/><circle cx="34" cy="55.5" r="1"/><circle cx="64" cy="53" r="1"/><circle cx="61" cy="55" r="1"/><circle cx="66" cy="55.5" r="1"/></g>`,
    pintinha: `<circle cx="63.5" cy="57.5" r="1.2" fill="#4a2c1c"/>`,
    coradas: `<ellipse cx="34" cy="56.5" rx="5" ry="3.2" fill="#ff5f86" opacity=".55"/><ellipse cx="66" cy="56.5" rx="5" ry="3.2" fill="#ff5f86" opacity=".55"/>` + [34, 66].map(x => `<path d="M${x - 2.4} ${55.6} l1 1.6 M${x} ${55.4} l1 1.6 M${x + 2.4} ${55.6} l1 1.6" stroke="#fff" stroke-width=".8" stroke-linecap="round" opacity=".8"/>`).join(''),
    bochechas: [35, 65].map(x => `<path transform="translate(${x} 56) scale(.42)" d="M0 7 C-12 -1 -7 -10 0 -4 C7 -10 12 -1 0 7Z" fill="#ff4f8b"/>`).join(''),
    estrelinhas: [[33, 56], [67, 56]].map(([x, y]) => `<path transform="translate(${x} ${y}) scale(.36)" d="M0 -9 L2.6 -3 9 -2.8 4 1.6 5.6 8 0 4.4 -5.6 8 -4 1.6 -9 -2.8 -2.6 -3Z" fill="#ffc400"/>`).join(''),
  }[id] || '';
}
// rosto/cabeça ("acessorio")
function rostoSVG(L, roupa, corPelo) {
  const esc = TINTA;
  return {
    oculos: `<g fill="none" stroke="${esc}" stroke-width="2.2"><circle cx="41" cy="48" r="7.2"/><circle cx="59" cy="48" r="7.2"/><path d="M48.2 48 H51.8 M33.8 47 L27 45 M66.2 47 L73 45"/></g><path d="M37 44 l3 -1.6" stroke="#fff" stroke-width="1.4" opacity=".7"/>`,
    escuros: `<g fill="${esc}"><path d="M32 44 H48 Q48 54 40 54 Q32 54 32 44Z M52 44 H68 Q68 54 60 54 Q52 54 52 44Z"/><path d="M48 46 H52" stroke="${esc}" stroke-width="2"/></g><path d="M35 46 L39 46" stroke="#fff" stroke-width="1.4" opacity=".6"/>`,
    bigode: P('M50 55 Q44 51 38 55 Q42 58 50 56 Q58 58 62 55 Q56 51 50 55Z', corPelo, 'stroke-width="1.4"'),
    fone: `<path d="M24 46 Q24 16 50 16 Q76 16 76 46" fill="none" stroke="${LINHA}" stroke-width="6.4"/><path d="M24 46 Q24 16 50 16 Q76 16 76 46" fill="none" stroke="#33334d" stroke-width="3.6"/>` + P('M19 42 h9 v14 h-9Z', '#ff5fa2', 'rx="4"') + P('M72 42 h9 v14 h-9Z', '#ff5fa2'),
    curativo: `<g transform="rotate(-30 64 39)">${P('M57 36 h14 v6 h-14Z', '#f7c59f', 'stroke-width="1.4"')}<rect x="62" y="36" width="4" height="6" fill="#e9a978"/></g>`,
    estrelas: [41, 59].map(x => `<path transform="translate(${x} 48)" d="M0 -9 L2.6 -3 9 -2.8 4 1.6 5.6 8 0 4.4 -5.6 8 -4 1.6 -9 -2.8 -2.6 -3Z" fill="rgba(255,196,0,.55)" stroke="#ff5fa2" stroke-width="1.8"/>`).join('') + `<path d="M48 47 H52" stroke="#ff5fa2" stroke-width="2"/>`,
    monoculo: `<circle cx="59" cy="48" r="6.8" fill="rgba(255,255,255,.25)" stroke="#d4a017" stroke-width="2.2"/><path d="M65.5 50 Q68 62 64 72" fill="none" stroke="#d4a017" stroke-width="1.2"/>`,
    flor: `<g transform="translate(69 28)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-5" rx="3.6" ry="5" transform="rotate(${a})" fill="#ff8fbf" stroke="${LINHA}" stroke-width="1.2"/>`).join('')}<circle r="3.2" fill="#ffd23f" stroke="${LINHA}" stroke-width="1.2"/></g>`,
    osso: `<g transform="translate(50 62) rotate(-8)"><rect x="-11" y="-2.2" width="22" height="4.4" rx="2" fill="#fbf4e4" stroke="#d9cbb7" stroke-width=".8"/>${[-11, 11].map(x => `<circle cx="${x}" cy="-2.6" r="3" fill="#fbf4e4" stroke="#d9cbb7" stroke-width=".8"/><circle cx="${x}" cy="2.6" r="3" fill="#fbf4e4" stroke="#d9cbb7" stroke-width=".8"/>`).join('')}</g>`,
    tapaolho: `<path d="M27 38 L73 54" stroke="#26263a" stroke-width="2"/><ellipse cx="59" cy="48.5" rx="7.2" ry="6.4" fill="#26263a"/><path d="M57 46 L61 46" stroke="#fff" stroke-width="1" opacity=".5"/>`,
  }[L.acessorio] || '';
}
// pescoço: vale pra todo mundo (nos bichinhos fica no lugar do antigo lencinho)
function pescocoSVG(L, roupa) {
  const c = roupa, esc = sombraDe(c);
  return {
    lenco: `<path d="M33 73 L67 73 L50 91 Z" fill="${c}"/><path d="M33 73 L67 73" stroke="rgba(0,0,0,.18)" stroke-width="2"/>`,
    amarrado: `<path d="M31 71.5 Q50 80 69 71.5 L69 77 Q50 86 31 77Z" fill="${c}"/><path d="M58 79 L66 92 L70 88Z M58 79 L56 94 L61 93Z" fill="${c}"/><circle cx="58.5" cy="79" r="3.6" fill="${esc}"/>`,
    coleira: `<path d="M31 72.5 Q50 81 69 72.5 L69 78 Q50 87 31 78Z" fill="${c}" stroke="${esc}" stroke-width="1"/><g fill="#ffe08a">${[36, 43, 57, 64].map(x => `<circle cx="${x}" cy="${x < 50 ? 77.6 + (x - 36) * 0.3 : 80 - (x - 57) * 0.3}" r="1"/>`).join('')}</g><circle cx="50" cy="87" r="4.4" fill="#ffc83d" stroke="#c99a12" stroke-width="1"/><path d="M50 83 v-2" stroke="#c99a12" stroke-width="1.4"/>`,
    sininho: `<path d="M30 71 Q50 81 70 71" fill="none" stroke="#e8455b" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="80" r="4.6" fill="#ffc83d" stroke="#c99a12" stroke-width="1"/><path d="M47 81 H53" stroke="#8a6a00" stroke-width="1.2"/><circle cx="50" cy="83" r="1" fill="#8a6a00"/>`,
    gravata: `<g transform="translate(50 76)"><path d="M0 0 L-11 -6 L-11 6Z M0 0 L11 -6 L11 6Z" fill="${c}" stroke="rgba(0,0,0,.3)" stroke-width="1"/><rect x="-3" y="-3.5" width="6" height="7" rx="2" fill="${c}" stroke="rgba(0,0,0,.35)" stroke-width="1"/></g>`,
    cachecol: `<path d="M28 70 Q50 82 72 70 L72 77 Q50 89 28 77Z" fill="${c}"/><path d="M60 78 L64 98 L72 96 L67 76Z" fill="${c}"/><g stroke="#fff" stroke-width="2" opacity=".7"><path d="M36 74 L36 81"/><path d="M50 77 L50 84"/><path d="M64 74 L64 81"/><path d="M62 88 L69 87"/></g>`,
    perolas: `<g fill="#fffaf2" stroke="#d9cbb7" stroke-width=".6">${Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (0.12 + 0.76 * i / 10); return `<circle cx="${(50 - 21 * Math.cos(a)).toFixed(1)}" cy="${(69 + 9 * Math.sin(a)).toFixed(1)}" r="2.3"/>`; }).join('')}</g>`,
    medalha: `<path d="M40 68 L50 84 L60 68" fill="none" stroke="#36b6ff" stroke-width="4"/><circle cx="50" cy="86" r="6" fill="#ffc83d" stroke="#c99a12" stroke-width="1.4"/><path d="M50 82.5 l1.2 2.5 2.7.3-2 1.8.6 2.7-2.5-1.4-2.5 1.4.6-2.7-2-1.8 2.7-.3z" fill="#fff6c4"/>`,
    palheta: `<path d="M36 70 Q50 82 64 70" fill="none" stroke="#33334d" stroke-width="1.6"/><path d="M50 79 C56 79 58 82 56 86 L51.4 93 Q50 94.6 48.6 93 L44 86 C42 82 44 79 50 79Z" fill="#ff8a3d" stroke="${LINHA}" stroke-width="1.4"/><path d="M47 82 Q50 81 53 82" stroke="#fff" stroke-width="1.2" opacity=".7" fill="none"/>`,
    aviador: `<path d="M29 71 Q50 81 71 71 L71 78 Q50 88 29 78Z" fill="#fbf7ef" stroke="#d9cfbf" stroke-width="1"/><path d="M62 79 Q72 88 86 86 Q78 92 66 90 Q60 86 58 80Z" fill="#fbf7ef" stroke="#d9cfbf" stroke-width="1"/>`,
  }[L.pescoco] || '';
}
function chapeuSVG(L, roupa, cab) {
  const cc = L.corChapeu && L.corChapeu !== 'auto' ? pega('corChapeu', L.corChapeu).cor : null;
  const cor = (orig) => cc || orig;
  return {
    bone: P('M27 38 Q28 18 50 18 Q72 18 73 38 Z', cor(roupa)) + P('M50 34 Q70 33 86 38 Q72 41 52 39Z', cor(roupa), 'opacity=".95"') + `<circle cx="50" cy="19" r="2" fill="#fff"/><path d="M34 26 Q42 21 50 21" stroke="#fff" stroke-width="2" opacity=".4" fill="none" stroke-linecap="round"/>`,
    laco: `<g transform="translate(64 24) rotate(20)">${P('M0 0 L-10 -7 L-10 7Z M0 0 L10 -7 L10 7Z', cor('#ff3d7f'), 'stroke-width="1.4"')}<circle r="3" fill="${mix(cor('#ff3d7f'), '#ffffff', .35)}" stroke="${LINHA}" stroke-width="1.2"/></g>`,
    gorro: P('M26 38 Q26 12 50 12 Q74 12 74 38 Z', cor(roupa)) + P('M24 33 h52 v8 h-52Z', '#fff', 'rx="4"') + E(50, 10, 5, 5, '#fff', 'stroke-width="1.6"'),
    festa: P('M38 28 L50 0 L62 28 Z', cor('#ffd23f')) + `<path d="M41 21 L59 21 M44 14 L56 14" stroke="#ff5fa2" stroke-width="3"/><circle cx="50" cy="1" r="3" fill="#36b6ff"/>`,
    gatinho: P('M28 30 L30 12 L42 24Z M72 30 L70 12 L58 24Z', cor(hexOk(cab) ? cab : '#6b3f22'), 'stroke-width="1.8"') + `<path d="M31 25 L32 17 L38 23Z M69 25 L68 17 L62 23Z" fill="#ff9ac8"/>`,
    bruxa: P('M20 30 Q50 22 80 30 Q50 36 20 30Z', cor('#3a2a6e')) + P('M34 29 L56 0 L66 28Z', cor('#3a2a6e')) + `<path d="M36 26 Q50 22 64 26 L64 29 Q50 26 36 29Z" fill="#ffd23f"/>`,
    cartola: P('M22 26 h56 v5 h-56Z', cor('#26263a')) + P('M34 4 h32 v24 h-32Z', cor('#26263a')) + `<rect x="34" y="21" width="32" height="5" fill="#e8455b"/>`,
    coroa: P('M32 26 L34 10 L42 18 L50 6 L58 18 L66 10 L68 26 Z', '#ffc400') + `<circle cx="50" cy="20" r="2.5" fill="#ff3d7f"/><circle cx="40" cy="22" r="1.8" fill="#36b6ff"/><circle cx="60" cy="22" r="1.8" fill="#2fd47a"/>`,
    aureola: `<ellipse cx="50" cy="12" rx="17" ry="5" fill="none" stroke="${LINHA}" stroke-width="6"/><ellipse cx="50" cy="12" rx="17" ry="5" fill="none" stroke="#ffd23f" stroke-width="3.4"/>`,
    obra: P('M24 34 Q24 12 50 12 Q76 12 76 34Z', cor('#ffc21f')) + P('M18 33 h64 v6 h-64Z', cor('#ffc21f'), 'rx="3"') + P('M46 12 h8 v21 h-8Z', mix(cor('#ffc21f'), '#ffffff', .3), 'stroke-width="1.4"') + `<path d="M30 22 Q36 16 44 15" stroke="#fff" stroke-width="2" opacity=".55" fill="none" stroke-linecap="round"/>`,
    aviador: P('M24 46 Q22 14 50 14 Q78 14 76 46 L70 46 Q70 26 50 26 Q30 26 30 46Z', cor('#8a5a34')) + P('M24 46 h6 v10 q-6 0 -6 -6Z M76 46 h-6 v10 q6 0 6 -6Z', cor('#8a5a34'), 'stroke-width="1.6"') + `<g>${[38, 62].map(x => `<circle cx="${x}" cy="27" r="7" fill="#9fd8ff" stroke="#6b4a2a" stroke-width="2.4"/><path d="M${x - 3} ${24} l3 -1.4" stroke="#fff" stroke-width="1.4"/>`).join('')}<path d="M45 27 h10" stroke="#6b4a2a" stroke-width="2.4"/></g>`,
    kart: P('M22 46 Q20 12 50 12 Q80 12 78 46 Q78 52 72 52 L72 40 Q60 34 50 34 Q40 34 28 40 L28 52 Q22 52 22 46Z', cor('#ef4a3c')) + `<path d="M34 18 Q50 12 66 18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M44 13 L44 34 M56 13 L56 34" stroke="#fff" stroke-width="2.4" opacity=".85"/>`,
  }[L.chapeu] || '';
}
// alien e robô: pescoço, rosto e chapéu por cima do desenho
function enfeites(L, roupa, cab, comPescoco) {
  return bochechaSVG(L.bochecha) + rostoSVG(L, roupa, cab) + (comPescoco ? pescocoSVG(L, roupa) : '') + chapeuSVG(L, roupa, cab);
}

const BASE = { tipo: 'pessoa', barba: 'nada', plumagem: 'sanhaco', pelagem: 'laranja', orelhas: 'medias', corAlien: 'verde', modeloAlien: 'antenas', corRobo: 'prata', modeloRobo: 'quadrado',  pele: 'p2', cabelo: 'curto', corCabelo: 'castanho', olhos: 'normal', boca: 'sorriso', roupa: 'camiseta', corRoupa: 'azul', chapeu: 'nada', acessorio: 'nada', fundo: 'lilas', corOlhos: 'preto', corBarba: 'auto', corChapeu: 'auto' };

// ---------- níveis ----------
// Nível n precisa de 50·n·(n−1) de XP: 2→100, 3→300, 4→600, 5→1000...
export function nivelDe(xp) {
  let n = 1;
  while (50 * (n + 1) * n <= xp) n++;
  return n;
}
export function faixaNivel(xp) {
  const n = nivelDe(xp), ini = 50 * n * (n - 1), fim = 50 * (n + 1) * n;
  return { n, ini, fim, frac: (xp - ini) / (fim - ini) };
}

export function itensNovos(antes, depois) {
  const out = [];
  for (const [parte] of PARTES) for (const it of CATALOGO[parte]) {
    if (!liberado(it, antes.nivel, antes.ach) && liberado(it, depois.nivel, depois.ach)) out.push(it.nome);
  }
  return out;
}

// ---------- bichinhos ----------
const ESC = '#2b1d5c';
const AVES = {
  sanhaco: { cabeca: '#a9bfd0', corpo: '#9db4c6', asa: '#4f8fb8', barriga: '#c9d7e2' },
  maritaca: { cabeca: '#5bbd4a', corpo: '#4caf50', asa: '#2e8b3e', barriga: '#93d66e', anel: '#f3efe0' },
  sabia: { cabeca: '#8b7860', corpo: '#8b7860', asa: '#6e5c47', barriga: '#e08a3c', anel: '#f2c14e' },
};

const GATOS = {
  laranja: { base: '#f4a259', claro: '#fde3c4' },
  cinza: { base: '#a3a8b6', claro: '#e6e8ee' },
  preto: { base: '#2f2b3a', claro: '#4a4558', escuro: true },
  branco: { base: '#fbfaf7', claro: '#ffffff', borda: '#e4ddd2' },
  frajola: { base: '#2f2b3a', claro: '#fbfaf7', escuro: true, frajola: true },
  siames: { base: '#f3e6d2', claro: '#fbf3e6', orelha: '#5a4033', mascara: '#6f513f' },
  rajado: { base: '#c9a27a', claro: '#f1e2cf', listras: '#7d5b3d' },
  tricolor: { base: '#fbfaf7', claro: '#ffffff', borda: '#e4ddd2', manchas: true },
  rosa: { base: '#ffb3d1', claro: '#ffe3ef' },
  lilas: { base: '#c4b0ff', claro: '#ece5ff' },
  galaxia: { base: '#26305e', claro: '#3d4a8a', escuro: true, estrelas: true },
  dourado: { base: '#e8b923', claro: '#fff1b3', brilho: true },
};

function desenharGato(L, roupa) {
  const g = GATOS[L.pelagem] || GATOS.laranja;
  const ln = pescocoSVG(L, roupa);
  const borda = g.borda ? ` stroke="${g.borda}" stroke-width="1.2"` : '';
  const orelhaE = g.manchas ? '#f0a050' : (g.orelha || g.base), orelhaD = g.manchas ? '#3a3340' : (g.orelha || g.base);
  return `<path d="M74 99 Q97 88 89 64" fill="none" stroke="${g.base}" stroke-width="7" stroke-linecap="round"/>
    <path d="M20 100 Q22 74 50 72 Q78 74 80 100Z" fill="${g.base}"${borda}/>
    <ellipse cx="50" cy="97" rx="13" ry="16" fill="${g.claro}"/>
    ${ln}
    <path d="M28 41 L26 11 L47 27Z" fill="${orelhaE}"${borda}/><path d="M72 41 L74 11 L53 27Z" fill="${orelhaD}"${borda}/>
    <path d="M31 34 L30 18 L42 27Z M69 34 L70 18 L58 27Z" fill="#ff9ac8"/>
    <ellipse cx="50" cy="47" rx="24" ry="22" fill="${g.base}"${borda}/>
    ${g.manchas ? `<path d="M29 33 Q39 26 46 33 Q41 45 29 43Z" fill="#f0a050"/><path d="M57 28 Q69 26 73 37 Q65 42 57 36Z" fill="#3a3340"/>` : ''}
    ${g.frajola ? `<path d="M50 33 Q44 45 37 55 Q50 72 63 55 Q56 45 50 33Z" fill="${g.claro}"/>` : ''}
    ${g.mascara ? `<ellipse cx="50" cy="55" rx="14" ry="11.5" fill="${g.mascara}" opacity=".85"/>` : ''}
    ${g.listras ? `<g stroke="${g.listras}" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M44 27 L45 34"/><path d="M50 26 L50 34"/><path d="M56 27 L55 34"/><path d="M27 47 L33 48.5"/><path d="M27 53 L33 52.5"/><path d="M73 47 L67 48.5"/><path d="M73 53 L67 52.5"/></g>` : ''}
    ${!g.frajola && !g.mascara ? `<ellipse cx="50" cy="57" rx="10.5" ry="7.5" fill="${g.claro}"/>` : ''}
    ${g.estrelas ? `<g fill="#fff">${[[36, 34, 1], [62, 30, 1.3], [44, 64, .8], [30, 88, 1.1], [66, 90, .9], [57, 80, .7], [70, 45, .8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><path d="M38 80 l1 2.4 2.5.3-1.9 1.6.6 2.5-2.2-1.3-2.2 1.3.6-2.5-1.9-1.6 2.5-.3z" fill="#ffd23f"/>` : ''}
    ${g.brilho ? `<g fill="#fff" opacity=".85"><path d="M34 30 l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/><path d="M68 84 l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/></g>` : ''}
    ${g.escuro ? `<circle cx="41" cy="48" r="6" fill="#ffe27a"/><circle cx="59" cy="48" r="6" fill="#ffe27a"/>` : ''}`;
}

// orelhas da Maltesinha: presas um pouco acima do meio da cabeça; o tamanho muda o comprimento
const COMPR_ORELHA = { curtas: 30, medias: 46, compridas: 56, super: 68, gigantes: 84 };
function orelhasMaltes(tam, c, sombra) {
  const y0 = 28, L = COMPR_ORELHA[tam] || 46, yb = y0 + L, larg = 6 + L * 0.1;
  const lado = (x, d) => `<path d="M${x} ${y0} Q${x - d * (larg + 6)} ${y0 + 5} ${x - d * larg} ${y0 + L * 0.5} Q${x - d * larg} ${yb - 4} ${x - d * 1} ${yb} Q${x + d * 8} ${yb - 9} ${x + d * 5} ${y0 + L * 0.5} Q${x + d * 4} ${y0 + 9} ${x} ${y0}Z" fill="${c}" stroke="${sombra}" stroke-width="1.4"/>
    <path d="M${x - d * (larg - 4)} ${y0 + L * 0.35} Q${x - d * (larg - 2)} ${y0 + L * 0.6} ${x - d * (larg - 5)} ${y0 + L * 0.85}" fill="none" stroke="${sombra}" stroke-width="1.2" stroke-linecap="round"/>`;
  return lado(31, 1) + lado(69, -1);
}

function desenharMaltes(L, roupa) {
  const c = '#fbf8f2', sombra = '#e6dccd';
  const ln = pescocoSVG(L, roupa);
  return `<path d="M15 100 Q17 71 50 69 Q83 71 85 100Z" fill="${c}" stroke="${sombra}" stroke-width="1.2"/>
    <g fill="${c}">${[[22, 84], [30, 76], [70, 76], [78, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/>`).join('')}</g>
    ${ln}
    <g fill="${c}" stroke="${sombra}" stroke-width="1.2">${[[36, 27], [50, 22], [64, 27]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g>
    <circle cx="50" cy="47" r="23" fill="${c}"/>
    <g fill="${c}">${[[36, 27], [50, 23], [64, 27]].map(([x, y]) => `<circle cx="${x}" cy="${y + 2}" r="8"/>`).join('')}</g>
    ${orelhasMaltes(L.orelhas, c, sombra)}
    ${L.chapeu === 'nada' ? `<path d="M46 25 Q48 11 50 9 Q52 11 54 25Z" fill="${c}" stroke="${sombra}" stroke-width="1"/><g transform="translate(50 19)"><path d="M0 0 L-8 -5 L-8 5Z M0 0 L8 -5 L8 5Z" fill="#ff7eb6"/><circle r="2.4" fill="#ff5fa2"/></g>` : ''}`;
}

// ---------- alien (cada modelo tem um formato de cabeça) ----------
const ALIEN_CLARO = { verde: '#c3f5a8', azul: '#bfe4ff', roxo: '#dccbff', rosa: '#ffd0e8', laranja: '#ffd6a8', prata: '#eef1f6', neon: '#b6ffc8', galaxia: '#4b4fa0', dourado: '#fff1b3' };
const CABECA_ALIEN = {
  antenas: 'M50 21 C70 21 78 33 76 45 C74 59 62 70 50 70 C38 70 26 59 24 45 C22 33 30 21 50 21Z',            // gota
  tresolhos: 'M50 13 C67 13 75 28 74 44 C73 60 62 70 50 70 C38 70 27 60 26 44 C25 28 33 13 50 13Z',          // ovo alto
  orelhudo: 'M50 25 C73 25 81 36 78 48 C75 62 62 70 50 70 C38 70 25 62 22 48 C19 36 27 25 50 25Z',          // largo e baixinho
  cabecudo: 'M50 10 C83 10 85 42 75 56 C69 66 58 71 50 71 C42 71 31 66 25 56 C15 42 17 10 50 10Z',          // cabeção
  tentaculos: 'M50 16 C78 16 84 34 74 44 C70 50 68 60 60 66 C56 69 53 70 50 70 C47 70 44 69 40 66 C32 60 30 50 26 44 C16 34 22 16 50 16Z', // cogumelo
  ciclope: 'M50 22 C64 22 74 32 74 46 C74 60 64 70 50 70 C36 70 26 60 26 46 C26 32 36 22 50 22Z',          // redondinho
};
function desenharAlien(L, roupa, ex) {
  const c = (CATALOGO.corAlien.find(x => x.id === L.corAlien) || CATALOGO.corAlien[0]).cor, claro = ALIEN_CLARO[L.corAlien] || '#c3f5a8';
  const m = CABECA_ALIEN[L.modeloAlien] ? L.modeloAlien : 'antenas';
  const linhaEsc = L.corAlien === 'galaxia' ? '#e9e4f5' : TINTA;
  const s = [];
  // o que fica atrás da cabeça
  const pontaAntena = ex === 'bravo' ? '#ff6a4d' : '#ffd23f';
  if (m === 'antenas') {
    const sobe = ex === 'surpreso' ? -3 : ex === 'triste' ? 4 : 0;
    s.push(traco(`M41 25 Q36 16 ${32 - sobe * 0.3} ${10 + Math.abs(sobe)} M59 25 Q64 16 ${68 + sobe * 0.3} ${10 + Math.abs(sobe)}`, LINHA, 5.6), traco(`M41 25 Q36 16 ${32 - sobe * 0.3} ${10 + Math.abs(sobe)} M59 25 Q64 16 ${68 + sobe * 0.3} ${10 + Math.abs(sobe)}`, c, 3));
    s.push(E(32 - sobe * 0.3, 9 + Math.abs(sobe), 4.2, 4.2, pontaAntena), E(68 + sobe * 0.3, 9 + Math.abs(sobe), 4.2, 4.2, pontaAntena));
  }
  if (m === 'orelhudo') s.push(P('M28 44 L4 32 L28 58Z M72 44 L96 32 L72 58Z', c) + `<path d="M27 46 L12 38 L27 53Z M73 46 L88 38 L73 53Z" fill="${claro}"/>`);
  if (m === 'tentaculos') {
    const ts = 'M38 20 Q30 8 36 3 Q42 0 41 8 M50 17 Q50 4 57 1 M62 20 Q72 10 66 4 Q60 1 63 9';
    s.push(traco(ts, LINHA, 7.6), traco(ts, c, 5), `<g fill="${claro}"><circle cx="41" cy="8" r="2"/><circle cx="57" cy="1.5" r="2"/><circle cx="63" cy="9" r="2"/></g>`);
  }
  // macacão espacial
  s.push(P('M18 104 Q19 79 36 75 Q50 72.5 64 75 Q81 79 82 104Z', roupa));
  s.push(`<path d="M36 75 Q50 72.5 64 75 Q60 80 50 81 Q40 80 36 75Z" fill="${sombraDe(roupa)}"/>`);
  s.push(P('M33 76.5 Q50 85 67 76.5 L66 81 Q50 89 34 81Z', '#e8edf6', 'stroke-width="1.6"'));
  s.push(E(50, 93, 5.2, 5.2, '#e8edf6', 'stroke-width="1.6"'), `<circle cx="50" cy="93" r="2.6" fill="${claro}"/>`);
  // pescoço fininho
  s.push(P('M45 62 L55 62 L55 77 Q50 79 45 77Z', c), `<path d="M46 64 L54 64 L54 70 Q50 72 46 70Z" fill="${sombraDe(c)}"/>`);
  // cabeça
  const brilhoNeon = L.corAlien === 'neon' ? ` style="filter: drop-shadow(0 0 3px #4dff7a)"` : '';
  s.push(`<g${brilhoNeon}>${P(CABECA_ALIEN[m], c)}</g>`);
  s.push(`<path d="M27 52 C31 62 40 67 50 67 C60 67 69 62 73 52 C67 60 59 63.5 50 63.5 C41 63.5 33 60 27 52Z" fill="${sombraDe(c)}" opacity=".7"/>`);
  s.push(traco(m === 'cabecudo' ? 'M30 26 Q38 16 50 15' : 'M33 31 Q39 24 49 23.5', '#fff', 2.6, 'opacity=".5"'));
  if (m === 'cabecudo') s.push(traco('M36 22 Q40 18 44 22 Q48 26 52 21 M56 19 Q60 15 64 20 M30 32 Q34 28 38 32 M60 29 Q65 25 70 30', claro, 1.8, 'opacity=".95"'));
  else s.push(`<g fill="${claro}" opacity=".85"><circle cx="66" cy="32" r="1.6"/><circle cx="70" cy="37" r="1.1"/><circle cx="31" cy="34" r="1.2"/></g>`);
  if (L.corAlien === 'galaxia') s.push(`<g fill="#fff">${[[36, 30, .9], [64, 28, 1.1], [32, 58, .8], [70, 56, .9], [56, 64, .7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`);
  // "sobrancelhas": dobrinhas da testa
  const corDobra = L.corAlien === 'galaxia' ? '#b9b4ff' : mix(c, '#1a2a10', 0.45);
  s.push(m === 'ciclope' ? ciclopeSobrancelha(ex, corDobra) : sobrancelhas(ex, corDobra, -2, 2.2));
  // olhos
  s.push(`<g class="av-olhos">${olhosAlien(m, ex, c)}</g>`);
  s.push(`<ellipse cx="32" cy="58" rx="4" ry="2.4" fill="#ff7e9e" opacity=".4"/><ellipse cx="68" cy="58" rx="4" ry="2.4" fill="#ff7e9e" opacity=".4"/>`);
  s.push(`<g class="av-boca">${ex === 'neutro' ? traco('M44.5 59.5 Q50 64 55.5 59.5', linhaEsc, 2.2) : bocaSVG('sorriso', ex, 50, 60.5, 0.72)}</g>`);
  return s.join('');
}
function ciclopeSobrancelha(ex, cor) {
  const d = { neutro: 'M42 32 Q50 29 58 32', feliz: 'M42 31 Q50 26.5 58 31', bravo: 'M42 30 Q50 35 58 30', surpreso: 'M42 29 Q50 23.5 58 29', triste: 'M42 33 Q50 28.5 58 33' }[ex];
  return traco(d, cor, 2.4);
}
function olhosAlien(m, ex, pele) {
  const amendoa = (x, y, rot, rx = 8.2, ry = 6) => {
    const r = ex === 'surpreso' ? 0 : rot, RX = ex === 'surpreso' ? 7 : rx, RY = ex === 'surpreso' ? 7.6 : ry;
    return `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${RX}" ry="${RY}" fill="#151026"/><ellipse cx="${x - RX * 0.32}" cy="${y - RY * 0.32}" rx="${RX * 0.3}" ry="${RY * 0.26}" fill="#fff"/><circle cx="${x + RX * 0.36}" cy="${y + RY * 0.32}" r="1.1" fill="#fff"/></g>`;
  };
  const arco = (x, y, w = 7) => traco(`M${x - w} ${y + 1.5} Q${x} ${y - 7.5} ${x + w} ${y + 1.5}`, '#151026', 3.6);
  const palpebra = (x, y, w, dentro) => {
    const l = x - w - 2, r = x + w + 2, top = y - 12, baixa = y - 1, alta = y - 9;
    const dirBaixa = (x < 50) === dentro;
    return `<path d="M${l} ${top} L${r} ${top} L${r} ${dirBaixa ? baixa : alta} L${l} ${dirBaixa ? alta : baixa}Z" fill="${pele}"/>`;
  };
  if (m === 'ciclope') {
    if (ex === 'feliz') return arco(50, 46, 10);
    const R = ex === 'surpreso' ? 12.5 : 11;
    let o = `<circle cx="50" cy="45" r="${R}" fill="#fff" stroke="${LINHA}" stroke-width="${LW}"/><circle cx="51" cy="46" r="${R * 0.55}" fill="#151026"/><circle cx="48.6" cy="43.6" r="2" fill="#fff"/>`;
    if (ex === 'bravo' || ex === 'triste') {
      const top = 30, baixaE = ex === 'bravo' ? 37 : 44, baixaD = ex === 'bravo' ? 44 : 37;
      o += `<path d="M37 ${top} L63 ${top} L63 ${ex === 'bravo' ? 41 : 36} L37 ${ex === 'bravo' ? 36 : 41}Z" fill="${pele}"/>` + traco(`M38.5 ${ex === 'bravo' ? 36 : 41} L61.5 ${ex === 'bravo' ? 41 : 36}`, LINHA, 2.2);
      void baixaE; void baixaD;
    }
    return o;
  }
  const y = 48.5, xs = [[40, 18], [60, -18]];
  let o = '';
  if (ex === 'feliz') o = xs.map(([x]) => arco(x, y)).join('');
  else {
    o = xs.map(([x, r]) => amendoa(x, y, r)).join('');
    if (ex === 'bravo') o += palpebra(40, y, 8, true) + palpebra(60, y, 8, true);
    if (ex === 'triste') o += palpebra(40, y, 8, false) + palpebra(60, y, 8, false);
  }
  if (m === 'tresolhos') {
    const y3 = 32;
    o += ex === 'feliz' ? arco(50, y3, 4.6) : `<ellipse cx="50" cy="${y3}" rx="5" ry="${ex === 'surpreso' ? 5.4 : 4.2}" fill="#151026"/><circle cx="48.6" cy="${y3 - 1.2}" r="1.3" fill="#fff"/>`;
  }
  return o;
}

// ---------- robô ----------
const escurecer = (hex, f = 0.72) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');
function desenharRobo(L, roupa, ex) {
  const c = (CATALOGO.corRobo.find(x => x.id === L.corRobo) || CATALOGO.corRobo[0]).cor, sombra = escurecer(c);
  const luz = roupa, tela = '#1d2433', m = L.modeloRobo;
  const Pr = (d, f, x = '') => P(d, f, x);
  // olho de luz (com expressão)
  const olhoLuz = (x, y = 47, r = 5) => {
    if (ex === 'feliz') return `<circle cx="${x}" cy="${y}" r="${r + 1.6}" fill="${tela}"/>` + traco(`M${x - r * 0.8} ${y + 1.2} Q${x} ${y - r * 1.1} ${x + r * 0.8} ${y + 1.2}`, luz, 2.6);
    const R = ex === 'surpreso' ? r * 1.2 : r;
    let o = `<circle cx="${x}" cy="${y}" r="${R + 1.6}" fill="${tela}"/><circle cx="${x}" cy="${y}" r="${R}" fill="${luz}"/><circle cx="${x - R * 0.35}" cy="${y - R * 0.35}" r="${R * 0.3}" fill="#fff"/>`;
    if (ex === 'bravo' || ex === 'triste') {
      const dentro = ex === 'bravo', l = x - R - 2.4, rr = x + R + 2.4, top = y - R - 3, alta = y - R - 1, baixa = y - 0.6;
      const dirBaixa = (x < 50) === dentro;
      o += `<path d="M${l} ${top} L${rr} ${top} L${rr} ${dirBaixa ? baixa : alta} L${l} ${dirBaixa ? alta : baixa}Z" fill="${c}"/>` + traco(`M${l} ${dirBaixa ? alta : baixa} L${rr} ${dirBaixa ? baixa : alta}`, sombra, 1.6);
    }
    return o;
  };
  // sobrancelhas de metal
  const barras = (y, xs = [41, 59]) => {
    const ang = { neutro: 0, feliz: -10, bravo: 22, surpreso: -6, triste: -22 }[ex], dy = ex === 'surpreso' ? -3 : ex === 'feliz' ? -1.5 : 0;
    return xs.map((x, i) => `<rect x="${x - 6}" y="${y + dy - 1.6}" width="12" height="3.4" rx="1.6" fill="${sombra}" stroke="${LINHA}" stroke-width="1.2" transform="rotate(${i ? -ang : ang} ${x} ${y + dy})"/>`).join('');
  };
  // boca: grade (normal) ou de luz (expressões)
  const boca = (y = 58, padrao = 'grade') => {
    if (ex === 'neutro') {
      if (padrao === 'sorriso') return traco(`M43 ${y} Q50 ${y + 5} 57 ${y}`, tela, 2.6);
      return `<rect x="41" y="${y}" width="18" height="6" rx="2" fill="${tela}"/><g stroke="${sombra}" stroke-width="1.2">${[45, 48.5, 52, 55.5].map(x => `<path d="M${x} ${y + 1} V${y + 5}"/>`).join('')}</g>`;
    }
    const fundoB = `<rect x="40" y="${y - 1}" width="20" height="9" rx="3" fill="${tela}"/>`;
    const d = { feliz: `M43 ${y + 1.5} Q50 ${y + 8} 57 ${y + 1.5}`, bravo: `M43 ${y + 5} L46.5 ${y + 2} L50 ${y + 5} L53.5 ${y + 2} L57 ${y + 5}`, triste: `M43 ${y + 6} Q50 ${y} 57 ${y + 6}`, surpreso: '' }[ex];
    return fundoB + (ex === 'surpreso' ? `<ellipse cx="50" cy="${y + 3.5}" rx="3" ry="3.4" fill="none" stroke="${luz}" stroke-width="2.2"/>` : traco(d, luz, 2.2));
  };
  const antena = (y = 25) => traco(`M50 ${y} V12`, LINHA, 4.6) + traco(`M50 ${y} V12`, sombra, 2.4) + E(50, 10, 4, 4, ex === 'bravo' ? '#ff4d4d' : luz) + `<circle cx="48.8" cy="8.8" r="1.2" fill="#fff"/>`;
  let cabeca = '';
  if (m === 'redondo') cabeca = antena(24) + E(50, 46, 23, 23, c) + traco('M33 34 Q40 27 49 26', '#fff', 2.4, 'opacity=".5"') + olhoLuz(41) + olhoLuz(59) + barras(37) + boca(57, 'sorriso');
  else if (m === 'tv') {
    const caraTV = {
      neutro: 'M36 46 L41 41 L46 46 M54 46 L59 41 L64 46 M43 52 Q50 58 57 52',
      feliz: 'M36 45 Q41 39 46 45 M54 45 Q59 39 64 45 M42 51 Q50 60 58 51',
      bravo: 'M36 40 L46 44 M54 44 L64 40 M38 47 h6 M56 47 h6 M43 55 L46.5 52.5 L50 55 L53.5 52.5 L57 55',
      surpreso: 'M38 44 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M56 44 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M47.5 54 a2.5 3 0 1 0 5 0 a2.5 3 0 1 0 -5 0',
      triste: 'M36 42 L46 40 M54 40 L64 42 M38 47 h6 M56 47 h6 M43 56 Q50 50 57 56',
    }[ex];
    cabeca = traco('M44 26 L34 10 M56 26 L66 10', LINHA, 4.4) + traco('M44 26 L34 10 M56 26 L66 10', sombra, 2.2) + `<circle cx="34" cy="10" r="2.6" fill="${luz}"/><circle cx="66" cy="10" r="2.6" fill="${luz}"/>`
      + Pr('M32 25 h36 q7 0 7 7 v28 q0 7 -7 7 h-36 q-7 0 -7 -7 v-28 q0 -7 7 -7Z', c) + `<rect x="30" y="30" width="40" height="31" rx="6" fill="${tela}"/>`
      + traco(caraTV, luz, 2.6) + `<circle cx="68" cy="64" r="1.6" fill="${luz}"/><circle cx="63" cy="64" r="1.6" fill="${sombra}"/>`;
  } else if (m === 'antigo') {
    const R = ex === 'surpreso' ? 8 : 7;
    cabeca = antena(26) + Pr('M21 38 h7 v16 h-7Z', sombra, 'stroke-width="1.6"') + Pr('M72 38 h7 v16 h-7Z', sombra, 'stroke-width="1.6"')
      + Pr('M27 26 h46 v40 h-46Z', c) + `<g fill="${sombra}">${[[31, 30], [69, 30], [31, 62], [69, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6"/>`).join('')}</g>`
      + [41, 59].map(x => (ex === 'feliz' ? `<circle cx="${x}" cy="45" r="${R}" fill="#f6f1e2" stroke="${LINHA}" stroke-width="1.6"/>` + traco(`M${x - 4} 46.5 Q${x} 41 ${x + 4} 46.5`, tela, 2.2)
        : `<circle cx="${x}" cy="45" r="${R}" fill="#f6f1e2" stroke="${LINHA}" stroke-width="1.6"/><path d="M${x} 45 L${x + (x < 50 ? 3 : -3)} ${41}" stroke="${tela}" stroke-width="1.6" stroke-linecap="round"/><circle cx="${x}" cy="45" r="1.4" fill="${luz}"/>`)).join('')
      + barras(35.5) + boca(56);
  } else if (m === 'visor') {
    const visor = ex === 'feliz' ? traco('M36 48 Q41 43 46 48 M54 48 Q59 43 64 48', luz, 3)
      : ex === 'surpreso' ? `<rect x="34" y="43" width="32" height="6" rx="3" fill="${luz}"/>`
      : `<rect x="34" y="44" width="32" height="4" rx="2" fill="${luz}" opacity=".95"/><rect x="34" y="44" width="10" height="4" rx="2" fill="#fff" opacity=".7"/>`;
    cabeca = traco('M27 32 L20 28 M73 32 L80 28', LINHA, 4.4) + traco('M27 32 L20 28 M73 32 L80 28', sombra, 2.4) + Pr('M43 24 h14 q16 0 16 16 v11 q0 16 -16 16 h-14 q-16 0 -16 -16 v-11 q0 -16 16 -16Z', c)
      + `<rect x="30" y="40" width="40" height="12" rx="6" fill="${tela}"/>` + visor + barras(35, [40, 60])
      + (ex === 'neutro' ? traco('M44 59 H56', sombra, 2.4) : boca(57));
  } else if (m === 'urso') {
    cabeca = E(31, 27, 8, 8, c) + E(69, 27, 8, 8, c) + `<circle cx="31" cy="27" r="4" fill="${luz}"/><circle cx="69" cy="27" r="4" fill="${luz}"/>`
      + E(50, 47, 23, 23, c) + `<ellipse cx="50" cy="57" rx="10" ry="7.5" fill="${escurecer(c, 0.86)}"/>` + olhoLuz(41, 45, 4.4) + olhoLuz(59, 45, 4.4) + barras(36)
      + `<ellipse cx="50" cy="54" rx="3.4" ry="2.4" fill="${tela}"/>` + (ex === 'neutro' ? traco('M46 59 Q50 62 54 59', tela, 1.8) : boca(58.5).replace(/x="40"/, 'x="42"').replace(/width="20"/, 'width="16"'));
  } else cabeca = antena(25) + Pr('M35 25 h30 q8 0 8 8 v26 q0 8 -8 8 h-30 q-8 0 -8 -8 v-26 q0 -8 8 -8Z', c) + `<rect x="31" y="29" width="14" height="4" rx="2" fill="#fff" opacity=".45"/>` + olhoLuz(41) + olhoLuz(59) + barras(37) + boca(57);
  return Pr('M30 74 h40 q8 0 8 8 v24 h-56 v-24 q0 -8 8 -8Z', c)
    + `<rect x="37" y="80" width="26" height="13" rx="3" fill="${tela}"/><circle cx="43" cy="86.5" r="2.4" fill="${luz}"/><circle cx="50" cy="86.5" r="2.4" fill="#ffd23f"/><circle cx="57" cy="86.5" r="2.4" fill="#2fd47a"/>`
    + Pr('M44 64 h12 v12 h-12Z', sombra, 'stroke-width="1.6"') + `<path d="M44 68 H56 M44 72 H56" stroke="${c}" stroke-width="1.2"/>`
    + `<g class="av-olhos"></g>` + cabeca;
}

function desenharBicho(L, roupa) {
  const tipo = L.tipo === 'passaro' ? L.plumagem : L.tipo;
  if (tipo === 'alien') return desenharAlien(L, roupa);
  if (tipo === 'robo') return desenharRobo(L, roupa);
  if (tipo === 'gato') return desenharGato(L, roupa);
  if (tipo === 'maltes') return desenharMaltes(L, roupa);
  if (tipo === 'caramelo') {
    const c = '#d99a4e', claro = '#f6d7a7', esc = '#a8682c';
    return `<path d="M18 100 Q20 74 50 72 Q80 74 82 100 Z" fill="${c}"/><ellipse cx="50" cy="96" rx="14" ry="14" fill="${claro}"/>
      ${pescocoSVG(L, roupa)}
      <path d="M33 38 L3 33 Q8 41 33 54 Z M67 38 L97 33 Q92 41 67 54 Z" fill="${c}"/>
      <path d="M31 41 L12 37.5 Q16 42 31 49 Z M69 41 L88 37.5 Q84 42 69 49 Z" fill="${claro}" opacity=".7"/>
      <ellipse cx="50" cy="46" rx="23" ry="22" fill="${c}"/>
      <path d="M44 25 Q50 22 56 25 Q54 36 50 40 Q46 36 44 25Z" fill="${claro}" opacity=".7"/>`;
  }
  if (tipo === 'morcego') {
    const c = '#6b5b8e', esc = '#4a3d66', rosa = '#f2a7c3';
    return `<path d="M50 78 L2 66 Q10 78 7 90 Q16 84 19 96 Q26 87 31 100 L50 100Z" fill="${esc}"/>
      <path d="M50 78 L98 66 Q90 78 93 90 Q84 84 81 96 Q74 87 69 100 L50 100Z" fill="${esc}"/>
      <ellipse cx="50" cy="96" rx="20" ry="22" fill="${c}"/>${pescocoSVG(L, roupa)}
      <path d="M30 38 L23 7 L45 26Z M70 38 L77 7 L55 26Z" fill="${c}"/>
      <path d="M31 33 L26.5 14 L40 27Z M69 33 L73.5 14 L60 27Z" fill="${rosa}"/>
      <ellipse cx="50" cy="46" rx="22" ry="21" fill="${c}"/>
      <ellipse cx="50" cy="52" rx="15" ry="12" fill="#8a7bab"/>`;
  }
  const a = AVES[tipo] || AVES.sanhaco;
  return `<ellipse cx="22" cy="90" rx="9" ry="19" transform="rotate(14 22 90)" fill="${a.asa}"/>
    <ellipse cx="78" cy="90" rx="9" ry="19" transform="rotate(-14 78 90)" fill="${a.asa}"/>
    <ellipse cx="50" cy="98" rx="28" ry="27" fill="${a.corpo}"/>
    <ellipse cx="50" cy="100" rx="18" ry="19" fill="${a.barriga}"/>
    ${tipo === 'sabia' ? `<g stroke="#f4efe6" stroke-width="1.6" stroke-linecap="round"><path d="M45 66 L44 71"/><path d="M50 67 L50 72"/><path d="M55 66 L56 71"/></g>` : ''}
    ${pescocoSVG(L, roupa)}
    <circle cx="50" cy="46" r="23" fill="${a.cabeca}"/>
    ${tipo === 'maritaca' ? `<g fill="#e53935"><circle cx="31" cy="60" r="2.2"/><circle cx="69" cy="60" r="2.2"/><circle cx="34" cy="64" r="1.6"/><circle cx="66" cy="64" r="1.6"/></g>` : ''}
    ${tipo === 'sanhaco' ? `<path d="M28 40 Q50 26 72 40" fill="none" stroke="${a.asa}" stroke-width="3" opacity=".35" stroke-linecap="round"/>` : ''}
    ${a.anel ? `<circle cx="41" cy="48" r="6.4" fill="${a.anel}"/><circle cx="59" cy="48" r="6.4" fill="${a.anel}"/>` : ''}`;
}

function focinho(L) {
  const tipo = L.tipo === 'passaro' ? L.plumagem : L.tipo;
  if (tipo === 'gato') {
    const g = GATOS[L.pelagem] || GATOS.laranja, linha = g.escuro && !g.frajola ? '#ece6f7' : ESC;
    return `<path d="M47.3 52.6 L52.7 52.6 L50 55.8Z" fill="#ff8fb1"/>
      <path d="M45.5 57.6 Q48 60.2 50 56.6 Q52 60.2 54.5 57.6" fill="none" stroke="${linha}" stroke-width="1.5" stroke-linecap="round"/>
      <g stroke="${linha}" stroke-width="1" stroke-linecap="round" opacity=".7"><path d="M39 55 L23 51.5"/><path d="M39 57.5 L23 59"/><path d="M61 55 L77 51.5"/><path d="M61 57.5 L77 59"/></g>`;
  }
  if (tipo === 'robo') return '';
  if (tipo === 'alien') return `<path d="M44.5 59 Q50 63.5 55.5 59" fill="none" stroke="${L.corAlien === 'galaxia' ? '#e9e4f5' : '#151026'}" stroke-width="2" stroke-linecap="round"/>`;
  if (tipo === 'maltes') return `<ellipse cx="50" cy="57" rx="10.5" ry="8" fill="#fffefb"/><ellipse cx="50" cy="53.4" rx="4" ry="3" fill="#1e1a26"/>
    <path d="M45.8 58.6 Q48 61.4 50 58.6 Q52 61.4 54.2 58.6" fill="none" stroke="${ESC}" stroke-width="1.5" stroke-linecap="round"/><path d="M48.5 60.4 Q50 65 51.5 60.4Z" fill="#ff7e9e"/>`;
  if (tipo === 'caramelo') return `<ellipse cx="50" cy="58" rx="11.5" ry="8.5" fill="#f6d7a7"/><ellipse cx="50" cy="53.5" rx="4.4" ry="3.2" fill="${ESC}"/>
    <path d="M45.5 59 Q48 62 50 59 Q52 62 54.5 59" fill="none" stroke="${ESC}" stroke-width="1.6" stroke-linecap="round"/><path d="M48.3 61 Q50 66.5 51.7 61Z" fill="#ff6f8e"/>`;
  if (tipo === 'morcego') return `<path d="M47.5 53 Q50 55.5 52.5 53" fill="none" stroke="${ESC}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M43 58 Q50 63.5 57 58" fill="none" stroke="${ESC}" stroke-width="2" stroke-linecap="round"/><path d="M45.6 59.6 L47.2 63.4 L48.6 60.6Z M51.4 60.6 L52.8 63.4 L54.4 59.6Z" fill="#fff"/>`;
  if (tipo === 'maritaca') return `<path d="M43.5 53 Q50 49.5 56.5 53 Q56 61.5 50 65 Q48.5 59 43.5 53Z" fill="#efe2c4" stroke="#b9a77f" stroke-width="1"/>`;
  if (tipo === 'sabia') return `<path d="M45 54 L55 54 L50 63.5Z" fill="#e8b730"/><path d="M45 54 L55 54" stroke="#b8860b" stroke-width="1"/>`;
  return `<path d="M45 54 L55 54 L50 62.5Z" fill="#5d6670"/>`;
}

// ---------- fundos com desenho ----------
const pata = (x, y, esc, rot, cor) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${esc})" fill="${cor}"><ellipse cx="0" cy="3" rx="4" ry="3.4"/><circle cx="-4.2" cy="-2.4" r="1.7"/><circle cx="-1.4" cy="-4.8" r="1.7"/><circle cx="1.4" cy="-4.8" r="1.7"/><circle cx="4.2" cy="-2.4" r="1.7"/></g>`;
const coracao = (x, y, e, cor) => `<path transform="translate(${x} ${y}) scale(${e})" d="M0 7 C-12 -1 -7 -10 0 -4 C7 -10 12 -1 0 7Z" fill="${cor}"/>`;
function padraoFundo(id) {
  switch (id) {
    case 'patinhas': return [[18, 22, .9, -20], [80, 18, .8, 25], [12, 58, .8, 10], [88, 55, .9, -15], [30, 8, .6, 30], [70, 6, .6, -30]].map(([x, y, e, r]) => pata(x, y, e, r, '#ffb3d1')).join('');
    case 'bolinhas': return `<g fill="#fff" opacity=".85">${[[12, 15], [30, 6], [50, 12], [70, 6], [88, 16], [8, 40], [92, 40], [20, 30], [80, 30], [6, 65], [94, 65]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>`;
    case 'nuvens': return `<g fill="#fff">${[[20, 22], [78, 14], [86, 52], [10, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/><circle cx="${x + 7}" cy="${y - 3}" r="7"/><circle cx="${x + 14}" cy="${y}" r="5.5"/><rect x="${x}" y="${y}" width="14" height="5.5"/>`).join('')}</g>`;
    case 'listras': return `<g stroke="#ffd36b" stroke-width="7">${[-40, -20, 0, 20, 40, 60, 80, 100, 120].map(x => `<path d="M${x} 0 L${x + 60} 100"/>`).join('')}</g>`;
    case 'coracoes': return [[16, 20, .9], [82, 16, .8], [10, 52, .7], [90, 50, .9], [36, 6, .55], [64, 6, .6]].map(([x, y, e]) => coracao(x, y, e, '#ff8fb1')).join('');
    case 'pordosol': return `<rect width="100" height="100" fill="#ffb27a"/><rect y="0" width="100" height="34" fill="#ff8fa3"/><rect y="34" width="100" height="18" fill="#ffa07a"/><circle cx="50" cy="66" r="26" fill="#ffd56b" opacity=".85"/>`;
    case 'estrelado': return `<g fill="#fff">${[[12, 18, 1.2], [26, 8, .8], [44, 14, 1], [62, 6, 1.3], [80, 14, .9], [90, 30, 1.1], [8, 40, .9], [92, 52, .8], [16, 62, 1], [86, 70, 1.2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><path d="M74 26 a7 7 0 1 0 6 -9 a5.5 5.5 0 1 1 -6 9z" fill="#ffe27a"/>`;
    case 'arcoiris': return `<g fill="none" stroke-width="6">${['#ff5fa2', '#ff9f43', '#ffd23f', '#2fd47a', '#36b6ff', '#8f6bff'].map((c, i) => `<circle cx="50" cy="70" r="${54 - i * 6}" stroke="${c}"/>`).join('')}</g>`;
    case 'confete': return [[12, 20, '#ff5fa2', 20], [26, 8, '#36b6ff', -30], [44, 14, '#ffd23f', 45], [64, 8, '#2fd47a', 10], [82, 18, '#8f6bff', -20], [90, 40, '#ff9f43', 60], [8, 44, '#2fd47a', -50], [14, 66, '#ffd23f', 30], [88, 64, '#ff5fa2', -10]].map(([x, y, c, r]) => `<rect x="${x}" y="${y}" width="6" height="3" rx="1" fill="${c}" transform="rotate(${r} ${x + 3} ${y + 1.5})"/>`).join('');
    case 'platina': return `<defs><linearGradient id="gPlat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f9fc"/><stop offset=".45" stop-color="#c9d4e2"/><stop offset=".55" stop-color="#eef3f9"/><stop offset="1" stop-color="#aebccf"/></linearGradient></defs><rect width="100" height="100" fill="url(#gPlat)"/><g fill="#fff">${[[14, 16, 1], [84, 14, 1.3], [10, 56, .9], [90, 54, 1.1], [50, 6, .8]].map(([x, y, e]) => `<path transform="translate(${x} ${y}) scale(${e})" d="M0 -6 L1.5 -1.5 L6 0 L1.5 1.5 L0 6 L-1.5 1.5 L-6 0 L-1.5 -1.5Z"/>`).join('')}</g>`;
    default: return '';
  }
}

// texto da frase de vitória
export function textoFrase(id) { return (CATALOGO.frase.find(f => f.id === id) || CATALOGO.frase[0]).nome; }
// bonequinho comemorando (animação + balãozinho de fala)
export function comemoracaoHTML(look = {}, tam = 150, comBalao = true) {
  const c = CATALOGO.comemora.some(x => x.id === look.comemora) ? look.comemora : 'pulinho';
  return `<div class="comemora c-${c}">${avatarSVG(look, tam)}${comBalao ? `<span class="balao-fala">${textoFrase(look.frase)}</span>` : ''}</div>`;
}
