/**
 * Páginas "Encanador [localidade] [vantagem]" (20/12/2026).
 * Cada página é uma mini matéria para quem mora na localidade: história e curiosidades com fonte,
 * dados locais conferidos e o caminho mais curto para chamar a ADP.
 * As vantagens do título vêm só do que o site já afirma (24 horas, caça-vazamento sem quebrar
 * por tentativa, valor antes de começar, base no CIC).
 */
import { CURITIBA_BAIRROS, RMC_CIDADES, BairroInfo, CidadeInfo } from '../data/encanadorLocal';
import { METRO_INVENTORY, Locality, CityInventory, QUALIFIED_PAGES } from '../data/metroNeighborhoods';
import { CONSOLIDATED_BAIRROS } from '../consolidations';

export const ENCANADOR_HUB_PATH = '/encanador';
export const ENCANADOR_LASTMOD = '2026-12-20';

export type EncanadorKind = 'bairro' | 'cidade' | 'rmc';

export interface EncanadorLocation {
  kind: EncanadorKind;
  name: string;
  slug: string;
  path: string;
  cityName: string;
  citySlug: string;
  bairro?: BairroInfo;
  cidade?: CidadeInfo;
  inventory?: CityInventory;
  locality?: Locality;
}

export interface Vantagem {
  key: 'base' | 'perto' | '24h' | 'semquebra' | 'orcamento' | 'cacavazamento';
  title: string; // vai no title/H1
  label: string; // frase curta para o selo do topo
  explain: string; // explicação honesta no corpo
  explainAlt: string;
}

const VANTAGENS: Record<Vantagem['key'], Vantagem> = {
  base: {
    key: 'base',
    title: 'com Base no Próprio Bairro',
    label: 'A base da ADP fica no próprio CIC',
    explain:
      'A equipe sai da Rua Luiz Maltaca, 36, dentro do próprio CIC. Para quem mora no bairro, é o atendimento que sai mais perto de casa; o horário é combinado no contato, conforme a agenda do dia.',
    explainAlt:
      'Estar no mesmo bairro da base ajuda: a equipe conhece as ruas do CIC e combina a visita direto pelo WhatsApp.',
  },
  perto: {
    key: 'perto',
    title: 'Perto da Base no CIC',
    label: 'A base da ADP fica no CIC, a poucos quilômetros',
    explain:
      'A equipe sai da base na Rua Luiz Maltaca, 36, no CIC. Para quem mora perto, isso costuma encurtar o caminho até a sua casa; o horário exato é combinado no contato, conforme a agenda do dia.',
    explainAlt:
      'Por estar a poucos quilômetros da base da ADP, o bairro fica numa das rotas mais curtas da equipe. Mesmo assim, o horário é sempre confirmado na hora do contato.',
  },
  '24h': {
    key: '24h',
    title: '24 Horas',
    label: 'Atendimento 24 horas',
    explain:
      'A ADP atende 24 horas. Cano estourado à noite ou vazamento no domingo não precisam esperar a segunda-feira: chame pelo WhatsApp ou pelo telefone e combine o horário com a central.',
    explainAlt:
      'Vazamento não marca hora. Por isso a ADP mantém atendimento 24 horas: mande mensagem no WhatsApp ou ligue, conte o que aconteceu e combine o horário.',
  },
  semquebra: {
    key: 'semquebra',
    title: 'Sem Quebra-Quebra',
    label: 'Vazamento localizado sem quebrar por tentativa',
    explain:
      'O vazamento escondido é procurado com geofone eletrônico, que escuta a água correndo dentro do cano. Assim o técnico chega ao ponto certo antes de abrir qualquer coisa, em vez de quebrar piso e parede por tentativa.',
    explainAlt:
      'Quebra-quebra por tentativa custa caro e suja a casa inteira. Com o geofone eletrônico, o técnico escuta o vazamento e marca o ponto antes de abrir; se for preciso trocar o cano, ele mostra onde e explica antes.',
  },
  orcamento: {
    key: 'orcamento',
    title: 'com Orçamento Antes do Serviço',
    label: 'Valor informado antes de começar',
    explain:
      'O técnico avalia no local, explica a causa e diz quanto vai custar antes de mexer em qualquer cano. O serviço só começa depois que você aprova.',
    explainAlt:
      'Nada de preço surpresa no fim: primeiro vem a avaliação, depois a explicação do problema e o valor. Só com o seu de acordo a equipe começa.',
  },
  cacavazamento: {
    key: 'cacavazamento',
    title: 'com Caça-Vazamento',
    label: 'Caça-vazamento com geofone eletrônico',
    explain:
      'Conta de água subindo sem motivo, mancha de umidade ou barulho de água com tudo fechado pedem caça-vazamento. A ADP usa geofone eletrônico para achar o ponto antes de abrir a parede.',
    explainAlt:
      'Muitas vezes o vazamento não aparece: ele só mostra a cara na conta de água. O caça-vazamento com geofone eletrônico encontra o ponto escondido sem abrir a casa por tentativa.',
  },
};

/** Hash estável para escolher variações de texto sem repetir o mesmo padrão em todas as páginas. */
export function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
const pick = <T,>(arr: T[], seed: string): T => arr[hashStr(seed) % arr.length];

export function vantagemFor(loc: EncanadorLocation): Vantagem {
  const km = loc.kind === 'bairro' ? loc.bairro!.kmCic : loc.kind === 'cidade' ? loc.cidade!.kmCic : 99;
  if (loc.kind === 'bairro' && loc.slug === 'cic') return VANTAGENS.base;
  if (loc.kind === 'bairro' && km <= 4) return VANTAGENS.perto;
  const pool: Vantagem['key'][] = ['24h', 'semquebra', 'orcamento', '24h', 'cacavazamento'];
  return VANTAGENS[pick(pool, `vant-${loc.path}`)];
}

const lc = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);
const fmtInt = (n: number) => n.toLocaleString('pt-BR');
const fmtKm = (n: number) => (n < 1 ? 'menos de 1 km' : `${n.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} km`);
const roundMil = (n: number) => {
  if (n >= 100000) return `cerca de ${Math.round(n / 1000)} mil`;
  return `cerca de ${(Math.round(n / 100) / 10).toLocaleString('pt-BR')} mil`;
};

// ---------- Localidades ----------

const slugOk = (s: string) => !CONSOLIDATED_BAIRROS[s];

let CACHE: EncanadorLocation[] | null = null;
export function getEncanadorLocations(): EncanadorLocation[] {
  if (CACHE) return CACHE;
  const out: EncanadorLocation[] = [];
  for (const b of CURITIBA_BAIRROS) {
    out.push({ kind: 'bairro', name: b.name, slug: b.slug, path: `${ENCANADOR_HUB_PATH}/${b.slug}`, cityName: 'Curitiba', citySlug: 'curitiba', bairro: b });
  }
  for (const c of RMC_CIDADES) {
    const inv = METRO_INVENTORY[c.slug];
    out.push({ kind: 'cidade', name: c.name, slug: c.slug, path: `${ENCANADOR_HUB_PATH}/${c.slug}`, cityName: c.name, citySlug: c.slug, cidade: c, inventory: inv });
    if (!inv) continue;
    const seen = new Set<string>();
    for (const l of inv.localities) {
      if (seen.has(l.slug)) continue;
      seen.add(l.slug);
      // "Sede" ou distrito com o próprio nome da cidade já é coberto pela página da cidade
      if (l.slug === 'sede' || l.slug === c.slug) continue;
      out.push({ kind: 'rmc', name: l.name, slug: l.slug, path: `${ENCANADOR_HUB_PATH}/${c.slug}/${l.slug}`, cityName: c.name, citySlug: c.slug, cidade: c, inventory: inv, locality: l });
    }
  }
  CACHE = out;
  return out;
}

export function findEncanadorLocation(a?: string, b?: string): EncanadorLocation | undefined {
  if (!a) return undefined;
  const path = b ? `${ENCANADOR_HUB_PATH}/${a}/${b}` : `${ENCANADOR_HUB_PATH}/${a}`;
  return getEncanadorLocations().find((l) => l.path === path);
}

/** Página de desentupidora já existente para a mesma localidade (para ligar as duas). */
export function desentupidoraPathFor(loc: EncanadorLocation): string | undefined {
  if (loc.kind === 'bairro') return slugOk(loc.slug) ? `/local/bairro/${loc.slug}` : undefined;
  if (loc.kind === 'cidade') return `/local/cidade/${loc.slug}`;
  const q = QUALIFIED_PAGES.find((p) => p.citySlug === loc.citySlug && p.slug === loc.slug);
  return q ? `/local/cidade/${q.citySlug}/${q.slug}` : `/local/cidade/${loc.citySlug}`;
}

/** Outras localidades com o mesmo nome (Curitiba ou outra cidade). */
export function homonymsOf(loc: EncanadorLocation): EncanadorLocation[] {
  const key = loc.slug;
  return getEncanadorLocations().filter((l) => l.path !== loc.path && l.kind !== 'cidade' && l.slug === key);
}

// ---------- Perfil hidráulico (o que mais aparece no tipo de ocupação) ----------

type Perfil = 'predios' | 'antigo' | 'comercial' | 'industrial' | 'rural' | 'casas';
const PREDIOS = ['batel', 'bigorrilho', 'agua-verde', 'cabral', 'juveve', 'centro-civico', 'cristo-rei', 'mossungue', 'vila-izabel', 'champagnat', 'ecoville'];
const ANTIGO = ['centro', 'sao-francisco', 'reboucas', 'prado-velho', 'alto-da-gloria', 'alto-da-xv', 'merces'];
const COMERCIAL = ['santa-felicidade', 'vista-alegre', 'portao'];
const INDUSTRIAL = ['cic', 'tatuquara', 'hauer', 'pinheirinho'];
const RURAL = ['umbara', 'campo-de-santana', 'caximba', 'ganchinho', 'lamenha-pequena', 'butiatuvinha', 'riviera', 'augusta', 'sao-miguel'];

function perfilOf(loc: EncanadorLocation): Perfil {
  if (loc.kind === 'rmc') {
    const c = loc.locality!.classification;
    if (c === 'bairro rural' || c === 'distrito' || c === 'localidade' || c === 'povoado') return 'rural';
    return 'casas';
  }
  if (loc.kind === 'cidade') return ['araucaria', 'sao-jose-dos-pinhais', 'quatro-barras'].includes(loc.slug) ? 'industrial' : 'casas';
  const s = loc.slug;
  if (PREDIOS.includes(s)) return 'predios';
  if (ANTIGO.includes(s)) return 'antigo';
  if (COMERCIAL.includes(s)) return 'comercial';
  if (INDUSTRIAL.includes(s)) return 'industrial';
  if (RURAL.includes(s)) return 'rural';
  return 'casas';
}

const PERFIL_TXT: Record<Perfil, { titulos: string[]; intros: string[]; itens: string[] }> = {
  predios: {
    titulos: ['Em prédio, o problema de um apartamento pode virar o problema do andar de baixo', 'Vazamento em apartamento: quando a mancha aparece no vizinho'],
    intros: [
      'Onde há muitos edifícios, boa parte dos chamados começa com uma mancha no teto do vizinho de baixo ou com a coluna de esgoto que volta pelo ralo. Antes de quebrar o banheiro, vale descobrir de onde a água está saindo de verdade.',
      'Em bairro de prédios, a água que escapa de um cano raramente fica só no seu apartamento. Ela desce pela laje, aparece no vizinho e vira assunto de síndico. Achar o ponto exato evita obra grande e discussão no condomínio.',
    ],
    itens: [
      'Infiltração no teto do apartamento de baixo: pode ser flexível, registro, ralo ou cano dentro da laje.',
      'Coluna de esgoto do prédio que devolve água pelo ralo dos andares baixos.',
      'Descarga que não para de correr e aumenta a conta do condomínio.',
      'Pressão fraca no chuveiro de um só ponto da casa.',
      'Ralo da área de serviço que transborda quando a máquina de lavar esvazia.',
      'Torneira ou misturador pingando sem parar.',
    ],
  },
  antigo: {
    titulos: ['Casas e prédios antigos pedem olhar mais cuidadoso para o encanamento', 'Encanamento antigo: onde o cano velho encontra o novo'],
    intros: [
      'Em áreas de ocupação antiga é comum encontrar trechos de cano de ferro galvanizado ou de manilha cerâmica convivendo com reformas novas em PVC. A emenda entre o velho e o novo é onde muitos vazamentos e entupimentos começam.',
      'Imóveis com muitas décadas de uso costumam esconder canos de materiais que já não se usam hoje. Uma reforma aqui e outra ali deixam o encanamento como uma colcha de retalhos, e é nas emendas que a água encontra saída.',
    ],
    itens: [
      'Cano de ferro com ferrugem por dentro, que reduz a pressão e escurece a água.',
      'Esgoto que entope sempre no mesmo trecho, sinal de cano antigo deformado ou com raiz.',
      'Umidade subindo pela parede perto de cozinhas e banheiros.',
      'Registro antigo que não fecha totalmente.',
      'Mau cheiro de esgoto em ralos pouco usados.',
      'Vazamento na ligação entre cano novo e cano antigo depois de reforma.',
    ],
  },
  comercial: {
    titulos: ['Onde há restaurante e comércio, gordura e uso intenso cobram o preço', 'Comércio de portas abertas não pode esperar o encanamento'],
    intros: [
      'Cozinhas que trabalham o dia inteiro mandam muita gordura para a rede. Ela esfria, gruda na parede do cano e fecha a passagem aos poucos, até o dia em que a pia de serviço para de escoar no meio do expediente.',
      'Em ruas com restaurantes, padarias e lojas, o encanamento trabalha muito mais do que numa casa. Banheiro de cliente, pia de cozinha e caixa de gordura precisam funcionar no horário de movimento.',
    ],
    itens: [
      'Pia de cozinha comercial que escoa cada vez mais devagar.',
      'Caixa de gordura transbordando ou com mau cheiro.',
      'Banheiro de cliente com vaso entupido em horário de movimento.',
      'Vazamento que aumenta a conta sem explicação.',
      'Ralo do salão ou da cozinha devolvendo água na lavagem.',
      'Registro ou torneira com defeito atrapalhando o serviço.',
    ],
  },
  industrial: {
    titulos: ['Casas, galpões e empresas dividem as mesmas ruas e os mesmos problemas', 'Do sobrado ao galpão: o encanador certo para cada caso'],
    intros: [
      'Em regiões com indústria e muitas casas ao redor, o encanador atende de tudo: do banheiro de um sobrado ao ramal de um galpão. A diferença está na escala, e o método certo depende do que a avaliação mostra.',
      'Onde fábricas, transportadoras e conjuntos residenciais são vizinhos, os chamados vão do vazamento no banheiro de casa à rede enterrada de um pátio. Em todos, o primeiro passo é avaliar antes de abrir.',
    ],
    itens: [
      'Ramal de esgoto entupido em galpão ou refeitório.',
      'Vazamento em rede enterrada no quintal ou no pátio.',
      'Caixa de inspeção cheia depois de chuva forte.',
      'Torneira, registro ou descarga com defeito em casa.',
      'Caixa d’água de empresa ou condomínio que precisa de limpeza.',
      'Banheiros coletivos com entupimento recorrente.',
    ],
  },
  rural: {
    titulos: ['Longe do centro, fossa, poço e caixa d’água entram na conta', 'Terreno grande, cano longo: o que muda no encanamento'],
    intros: [
      'Em áreas mais afastadas ou com cara de interior, nem toda casa está ligada à rede de esgoto. Fossa séptica, caixa d’água grande e canos longos até a rua mudam o tipo de problema que aparece.',
      'Onde os terrenos são maiores e há chácaras e sítios por perto, o encanamento percorre um caminho longo até a casa. Um vazamento enterrado pode passar meses sem aparecer, e a fossa precisa de atenção periódica.',
    ],
    itens: [
      'Fossa cheia, com mau cheiro ou retorno pelo vaso.',
      'Caixa d’água que precisa de limpeza e vedação.',
      'Vazamento em cano enterrado no terreno, difícil de achar a olho.',
      'Esgoto lento por falta de caimento no trecho até a fossa.',
      'Pressão fraca nos pontos mais distantes da caixa d’água.',
      'Grama sempre molhada num ponto do quintal, sinal de cano furado.',
    ],
  },
  casas: {
    titulos: ['Em bairro de casas e sobrados, os problemas mais comuns são os do dia a dia', 'Os chamados que mais aparecem em casas e sobrados', 'O que costuma dar errado no encanamento de casa'],
    intros: [
      'Onde predominam casas e sobrados, o encanador costuma ser chamado para o que atrapalha a rotina da família: a pia que não desce, o vaso que entope, a mancha na parede ou a conta de água que dobrou sem ninguém saber por quê.',
      'Na maior parte das casas, o problema começa pequeno: um pingo, um ralo lento, um cheiro estranho. Deixado para depois, vira conta alta, piso estufado ou banheiro interditado no pior dia possível.',
      'Em casa, o encanamento só é lembrado quando falha. E costuma falhar nos pontos de mais uso: cozinha, banheiro e área de serviço, além dos canos escondidos que levam água para tudo isso.',
    ],
    itens: [
      'Vazamento escondido que faz a conta de água subir.',
      'Vaso sanitário entupido ou descarga que não para.',
      'Pia da cozinha e ralo do banheiro escoando devagar.',
      'Mancha de umidade em parede de banheiro ou cozinha.',
      'Chuveiro com pouca pressão ou registro pingando.',
      'Caixa d’água transbordando pelo ladrão.',
    ],
  },
};

function perfilPara(loc: EncanadorLocation) {
  const p = PERFIL_TXT[perfilOf(loc)];
  const h = hashStr('perfil-' + loc.path);
  const n = p.itens.length;
  const itens = [0, 1, 2, 3].map((k) => p.itens[(h + k) % n]).filter((v, i, a) => a.indexOf(v) === i);
  return { titulo: p.titulos[h % p.titulos.length], intro: p.intros[(h >> 3) % p.intros.length], itens };
}

// ---------- Textos ----------

export interface EncanadorContent {
  vantagem: Vantagem;
  vantagemTexto: string;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  dek: string;
  whatsappText: string;
  materiaTitulo: string;
  materia: string[];
  curiosidades: string[];
  fontes: { label: string; url: string }[];
  numeros: { label: string; value: string; href?: string }[];
  perfil: { titulo: string; intro: string; itens: string[] };
  passos: string[];
  faqs: { q: string; a: string }[];
  imageAlt: string;
  ctaMeio: string;
}

const MAX_TITLE = 62;

function buildTitle(core: string, vt: Vantagem, tail: string): string {
  const full = `${core} ${vt.title} | ${tail}`;
  if (full.length <= MAX_TITLE) return full;
  const noTail = `${core} ${vt.title} | ADP`;
  return noTail.length <= MAX_TITLE + 6 ? noTail : `${core} | ADP`;
}

function passos(loc: EncanadorLocation, onde: string): string[] {
  const a = [
    `Chame a ADP no WhatsApp ou pelo telefone e diga que está ${onde}, com a rua e um ponto de referência.`,
    `Mande no WhatsApp, ${onde}, uma foto ou um vídeo curto do problema: a mancha, o vazamento, o ralo ou a pia.`,
    `Abra o WhatsApp da ADP, escreva que o atendimento é ${onde} e conte o que está acontecendo.`,
  ];
  const b = [
    'Feche o registro se a água estiver vazando e evite usar o ponto com problema até a equipe chegar.',
    'Enquanto espera, desligue o registro do ponto que vaza e não jogue soda cáustica no cano.',
    'Se houver vazamento ativo, feche o registro geral. Se for entupimento, pare de usar aquele ralo ou vaso.',
  ];
  const c = [
    'O técnico avalia no local, explica a causa e informa o valor antes de começar. Você só aprova se concordar.',
    'Na visita, o técnico mostra o que encontrou, diz o método e quanto custa antes de mexer em qualquer cano.',
  ];
  const d = [
    'Feito o serviço, o teste é feito na sua frente e tudo fica registrado em ordem de serviço. Nota fiscal para quem pedir.',
    'No fim, o reparo é testado com você olhando. Pagamento em PIX, cartão ou dinheiro; nota fiscal para quem solicitar.',
  ];
  const s = loc.path;
  return [pick(a, s + 'p1'), pick(b, s + 'p2'), pick(c, s + 'p3'), pick(d, s + 'p4')];
}

export function buildEncanadorContent(loc: EncanadorLocation): EncanadorContent {
  const vt = vantagemFor(loc);
  const base = loc.kind === 'bairro' ? bairroContent(loc, vt) : loc.kind === 'cidade' ? cidadeContent(loc, vt) : rmcContent(loc, vt);
  return { ...base, vantagemTexto: pick([vt.explain, vt.explainAlt], 'vtx-' + loc.path) };
}

function bairroContent(loc: EncanadorLocation, vt: Vantagem): Omit<EncanadorContent, 'vantagemTexto'> {
  const b = loc.bairro!;
  const s = loc.path;
  const viz = b.vizinhos.slice(0, 3).map((v) => v.name);
  const vizTxt = `${viz.slice(0, -1).join(', ')} e ${viz[viz.length - 1]}`;
  const onde = `no bairro ${b.name}`;
  const regionalTxt = b.regional ? (b.regional.includes('parte') ? `atendido pelas regionais ${b.regional}` : `da Regional ${b.regional}`) : '';
  const titulosMateria = [
    `${b.name}: a história que está no nome do bairro`,
    `De onde vem o nome ${b.name}`,
    `O que o nome ${b.name} conta sobre o bairro`,
    `${b.name} antes de ser bairro: o que a história registra`,
    `Você sabe por que o bairro se chama ${b.name}?`,
  ];
  const aberturas = [
    `Quem mora ${onde} passa todo dia por ruas que guardam uma história pouco contada. Antes de falar de cano e de vazamento, vale conhecer um pouco do lugar.`,
    `Todo bairro tem uma história, e a do ${b.name} começa pelo próprio nome. Separamos o que os registros contam, para quem vive ali e para quem está chegando.`,
    `Morar ${onde} é fazer parte de uma história que vem de longe. Esta página reúne o que se sabe sobre o bairro e, no fim, como resolver o problema hidráulico da sua casa sem dor de cabeça.`,
    `Nem todo morador sabe, mas o nome ${b.name} tem explicação. Contamos aqui o que as fontes registram e, logo depois, como chamar um encanador de confiança no bairro.`,
  ];
  const materia: string[] = [pick(aberturas, s + 'ab')];
  if (b.origem) materia.push(b.origem);
  if (b.lugares.length >= 2) {
    const lug = b.lugares.slice(0, 3).join(', ');
    materia.push(
      pick(
        [
          `Entre os lugares que aparecem na história do bairro estão ${lug}.`,
          `A história do ${b.name} passa por referências que muitos moradores conhecem: ${lug}.`,
          `Nomes como ${lug} ajudam a entender como o ${b.name} se formou.`,
        ],
        s + 'lug',
      ),
    );
  }
  const vizinhoFrase = pick(
    [
      `Hoje o ${b.name} faz divisa ou fica bem perto de ${vizTxt}${regionalTxt ? `, e é ${regionalTxt}` : ''}.`,
      `No mapa atual, os vizinhos mais próximos do ${b.name} são ${vizTxt}${regionalTxt ? `. O bairro é ${regionalTxt}` : ''}.`,
      `${regionalTxt ? `O ${b.name} é ${regionalTxt}` : `O ${b.name} fica em Curitiba`} e tem como vizinhos mais próximos ${vizTxt}.`,
    ],
    s + 'viz',
  );
  materia.push(vizinhoFrase.replace('é da Regional', 'pertence à Regional'));

  const numeros: EncanadorContent['numeros'] = [];
  if (b.regional) {
    numeros.push({ label: 'Regional da Prefeitura', value: b.regional, href: b.regionalUrl || undefined });
    if (b.regionalPop) numeros.push({ label: 'Moradores da regional (Censo 2022)', value: `${fmtInt(b.regionalPop)} pessoas, segundo a Prefeitura` });
  }
  numeros.push({ label: 'Distância até a base da ADP', value: b.kmCic === 0 ? 'A base fica no próprio bairro, na Rua Luiz Maltaca, 36' : `${fmtKm(b.kmCic)} em linha reta, do centro do bairro ao centro da CIC` });
  numeros.push({ label: 'Bairros mais próximos', value: b.vizinhos.map((v) => `${v.name} (${fmtKm(v.km)})`).join(', ') });

  const fontes = [{ label: b.fonte.label, url: b.fonte.url }];
  if (b.fonte2) fontes.push({ label: 'Prefeitura de Curitiba, 09/05/2023', url: b.fonte2 });
  if (b.regionalUrl) fontes.push({ label: `Prefeitura de Curitiba, Regional ${b.regional}`, url: b.regionalUrl });

  const deks = [
    `Vazamento, cano estourado, descarga que não para ou pia entupida ${onde}? A ADP atende com base no CIC, a ${b.kmCic ? fmtKm(b.kmCic) : 'poucos metros'} em linha reta. Fale pelo WhatsApp.`,
    `Encanador ${onde} para vazamentos, entupimentos e consertos de casa e de prédio. ${vt.label}. Chame no WhatsApp e mande uma foto do problema.`,
    `${vt.label}. A ADP atende ${onde} e nos vizinhos ${vizTxt}. Explique o problema no WhatsApp e combine o horário.`,
  ];

  const kmA = b.kmCic === 0
    ? 'A base da ADP fica no próprio bairro, na Rua Luiz Maltaca, 36, no CIC.'
    : `Em linha reta, o centro do ${b.name} fica a ${fmtKm(b.kmCic)} do centro da CIC, onde está a base da ADP. O tempo real de chegada depende do trânsito e da agenda, e é combinado no contato.`;
  const faqs = [
    { q: `A ADP atende encanador no bairro ${b.name}?`, a: `Sim. O ${b.name} está dentro da área atendida pela ADP em Curitiba. Chame pelo WhatsApp (41) 98517-1966 ou ligue (41) 3345-1194, informe a rua e o que está acontecendo.` },
    { q: `Qual a distância da ADP até o ${b.name}?`, a: kmA },
    pick(
      [
        { q: `Quanto custa um encanador no ${b.name}?`, a: 'O valor depende do problema, do acesso ao cano e do método. Por isso o técnico avalia no local e informa o preço antes de começar. Nada é feito sem a sua aprovação.' },
        { q: `Precisa quebrar a parede para achar vazamento no ${b.name}?`, a: 'Na maioria dos casos, não para localizar. O caça-vazamento usa geofone eletrônico para achar o ponto antes de abrir. Se o cano precisar de troca, a equipe mostra onde e explica antes de qualquer abertura.' },
        { q: `O que informar ao chamar encanador no ${b.name}?`, a: 'A rua com número, um ponto de referência, se é casa, apartamento ou comércio, e o que está acontecendo. Uma foto ou vídeo curto pelo WhatsApp ajuda muito na conversa inicial.' },
      ],
      s + 'faq3',
    ),
    { q: `A ADP também atende nos bairros vizinhos ao ${b.name}?`, a: `Sim. A equipe atende em ${b.vizinhos.map((v) => v.name).join(', ')} e nos demais bairros de Curitiba. Cada bairro tem a sua página com a história do lugar.` },
  ];
  if (b.regional && !b.regional.includes('parte')) {
    faqs.push({ q: `De qual regional da Prefeitura é o ${b.name}?`, a: `O ${b.name} é atendido pela Regional ${b.regional}${b.regionalPop ? `, que reúne ${fmtInt(b.regionalPop)} moradores segundo estimativa da Prefeitura com base no Censo 2022` : ''}.` });
  }

  return {
    vantagem: vt,
    title: buildTitle(`Encanador ${b.name}`, vt, 'Curitiba | ADP'),
    description: `Encanador no bairro ${b.name}, Curitiba: ${lc(vt.label)}. Vazamento, entupimento e consertos. ${b.origem ? 'Conheça a história do nome do bairro e ' : ''}chame a ADP no WhatsApp (41) 98517-1966.`.slice(0, 300),
    h1: `Encanador ${b.name} ${vt.title}`,
    kicker: `Bairro ${b.name} · Curitiba${b.regional && !b.regional.includes('parte') ? ` · Regional ${b.regional}` : ''}`,
    dek: pick(deks, s + 'dek'),
    whatsappText: `Olá! Achei o site da ADP. Preciso de encanador no bairro ${b.name}, em Curitiba. O problema é: `,
    materiaTitulo: pick(titulosMateria, s + 'mt'),
    materia,
    curiosidades: b.curiosidades,
    fontes,
    numeros,
    perfil: perfilPara(loc),
    passos: passos(loc, onde),
    faqs,
    imageAlt: `Imagem ilustrativa de encanador da ADP em atendimento em Curitiba, para quem mora no bairro ${b.name}`,
    ctaMeio: pick(
      [
        `Problema hidráulico agora ${onde}? Mande uma foto pelo WhatsApp e a central orienta o próximo passo.`,
        `Mora ${onde} e a água está vazando? Feche o registro e chame a ADP pelo WhatsApp.`,
        `Pia, ralo, vaso ou vazamento ${onde}: fale com a ADP e combine a visita.`,
      ],
      s + 'cta',
    ),
  };
}

function cidadeContent(loc: EncanadorLocation, vt: Vantagem): Omit<EncanadorContent, 'vantagemTexto'> {
  const c = loc.cidade!;
  const inv = loc.inventory;
  const s = loc.path;
  const onde = `em ${c.name}`;
  const materia: string[] = [
    pick(
      [
        `${c.name} tem uma história que muita gente que mora ali não conhece. Antes de falar de encanamento, vale saber como a cidade chegou até aqui.`,
        `Quem vive ${onde} ou acabou de se mudar para lá talvez não saiba de onde vem a cidade. Reunimos o que as fontes oficiais registram.`,
        `${c.name} faz parte da Região Metropolitana de Curitiba, mas tem caminho próprio. Contamos um pouco dele e, depois, como chamar encanador na cidade.`,
      ],
      s + 'ab',
    ),
  ];
  if (c.origem) materia.push(c.origem);
  if (c.emancipacao) materia.push(`Pelo registro do IBGE, a cidade foi ${lc(c.emancipacao.replace(/\.$/, ''))}.`);
  const numeros: EncanadorContent['numeros'] = [];
  if (c.pop) numeros.push({ label: 'População (Censo 2022, IBGE)', value: `${roundMil(c.pop)} habitantes`, href: c.popFonte || undefined });
  if (c.gentilico) numeros.push({ label: 'Quem nasce na cidade é', value: c.gentilico });
  numeros.push({ label: 'Distância até a base da ADP', value: `${fmtKm(c.kmCic)} em linha reta, da sede do município ao centro da CIC, em Curitiba` });
  if (inv) numeros.push({ label: 'Bairros e localidades nesta página', value: `${inv.localities.filter((l) => l.slug !== 'sede' && l.slug !== c.slug).length}, segundo ${inv.sourceLabel}` });
  const fontes: { label: string; url: string }[] = [];
  const seen = new Set<string>();
  for (const q of c.curiosidades) if (q.fonte && !seen.has(q.fonte)) { seen.add(q.fonte); fontes.push({ label: q.fonte.includes('ibge') ? 'IBGE, histórico do município' : 'Fonte da curiosidade', url: q.fonte }); }
  if (c.popFonte && !seen.has(c.popFonte)) fontes.push({ label: c.popFonte.includes('aen') ? 'Agência Estadual de Notícias (AEN), Censo 2022' : 'Fonte da população', url: c.popFonte });
  const faqs = [
    { q: `A ADP atende encanador ${onde}?`, a: `Sim. ${c.name} faz parte da área de cobertura da ADP. A equipe sai da base no CIC, em Curitiba, e o horário é combinado no contato, conforme a localização e a agenda do dia. A ADP não tem filial na cidade.` },
    { q: `Qual a distância de ${c.name} até a ADP?`, a: `Em linha reta, a sede de ${c.name} fica a ${fmtKm(c.kmCic)} do centro da CIC, onde está a base da ADP. O caminho real pela estrada é maior.` },
    { q: `Quanto custa encanador ${onde}?`, a: 'Depende do problema e do acesso ao cano. O técnico avalia no local e informa o valor antes de começar; o serviço só é feito depois da sua aprovação.' },
    { q: `Quais bairros de ${c.name} a ADP atende?`, a: inv ? `Todos os do município. Nesta página estão ${inv.localities.slice(0, 6).map((l) => l.name).join(', ')} e outros, cada um com página própria.` : `Toda a cidade. Informe o bairro e a rua no contato.` },
  ];
  return {
    vantagem: vt,
    title: buildTitle(`Encanador ${c.name}`, vt, 'ADP'),
    description: `Encanador em ${c.name}: ${lc(vt.label)}. Vazamento, entupimento e consertos, com a história da cidade e os bairros atendidos. WhatsApp (41) 98517-1966.`,
    h1: `Encanador ${c.name} ${vt.title}`,
    kicker: `${c.name} · Região Metropolitana de Curitiba`,
    dek: pick(
      [
        `Vazamento, cano estourado ou entupimento ${onde}? A ADP atende a cidade saindo da base no CIC. Fale pelo WhatsApp e combine o horário.`,
        `${vt.label}. Encanador para casas, prédios e comércios ${onde}. Mande uma foto do problema no WhatsApp.`,
      ],
      s + 'dek',
    ),
    whatsappText: `Olá! Achei o site da ADP. Preciso de encanador em ${c.name}. Bairro: `,
    materiaTitulo: pick([`${c.name}: curiosidades que pouca gente conhece`, `A história de ${c.name} em poucas linhas`, `O que você talvez não saiba sobre ${c.name}`], s + 'mt'),
    materia,
    curiosidades: c.curiosidades.map((q) => q.texto),
    fontes,
    numeros,
    perfil: perfilPara(loc),
    passos: passos(loc, onde),
    faqs,
    imageAlt: `Imagem ilustrativa de encanador da ADP em atendimento, para quem mora em ${c.name}`,
    ctaMeio: `Precisa de encanador ${onde}? Diga o bairro no WhatsApp e a central combina a visita.`,
  };
}

const CLASS_TXT: Record<string, string> = {
  bairro: 'bairro',
  'bairro urbano': 'bairro urbano',
  'bairro rural': 'bairro rural',
  distrito: 'distrito',
  localidade: 'localidade',
  povoado: 'povoado',
};

function rmcContent(loc: EncanadorLocation, vt: Vantagem): Omit<EncanadorContent, 'vantagemTexto'> {
  const c = loc.cidade!;
  const inv = loc.inventory!;
  const l = loc.locality!;
  const s = loc.path;
  const tipo = CLASS_TXT[l.classification] || 'localidade';
  const onde = `no ${l.name}, em ${c.name}`;
  const idx = inv.localities.findIndex((x) => x.slug === l.slug);
  const curi = c.curiosidades.length ? c.curiosidades[(idx < 0 ? 0 : idx) % c.curiosidades.length] : undefined;
  const homs = homonymsOf(loc);
  const materia: string[] = [
    pick(
      [
        `O ${l.name} aparece na lista oficial de ${c.name} como ${tipo}. Para quem mora ali, é o pedaço da cidade onde a vida acontece; para o encanador, é o endereço que precisa estar certo para a equipe chegar.`,
        `Morar no ${l.name} é viver em ${c.name}, município da Região Metropolitana de Curitiba. A prefeitura e o IBGE registram o lugar como ${tipo}.`,
        `${l.name} é ${tipo === 'distrito' ? 'um distrito' : tipo === 'localidade' || tipo === 'povoado' ? `uma ${tipo}` : `um ${tipo}`} de ${c.name}, segundo ${inv.sourceLabel}. Separamos curiosidades da cidade e o jeito mais rápido de chamar a ADP.`,
      ],
      s + 'ab',
    ),
  ];
  if (curi) materia.push(`Uma curiosidade de ${c.name}: ${curi.texto.charAt(0).toLowerCase()}${curi.texto.slice(1)}`);
  if (homs.length) {
    materia.push(`Atenção ao nome: existe ${homs.length > 1 ? 'mais de um lugar' : 'outro lugar'} chamado ${l.name} na região (${homs.map((h) => h.cityName).join(', ')}). Ao chamar, diga sempre o município junto com o bairro.`);
  }
  const numeros: EncanadorContent['numeros'] = [
    { label: 'Município', value: `${c.name} (PR)` },
    { label: 'Classificação', value: `${tipo}, segundo ${inv.sourceLabel}`, href: inv.sourceUrl },
  ];
  if (c.pop) numeros.push({ label: `População de ${c.name} (Censo 2022)`, value: `${roundMil(c.pop)} habitantes` });
  numeros.push({ label: 'Distância até a base da ADP', value: `${fmtKm(c.kmCic)} em linha reta, da sede de ${c.name} ao centro da CIC` });
  const fontes = [{ label: inv.sourceLabel, url: inv.sourceUrl }];
  if (curi?.fonte) fontes.push({ label: curi.fonte.includes('ibge') ? 'IBGE, histórico do município' : 'Fonte da curiosidade', url: curi.fonte });
  const faqs = [
    { q: `A ADP atende encanador no ${l.name}, em ${c.name}?`, a: `Sim. ${c.name} está na área de cobertura da ADP e o ${l.name} fica dentro do município. A equipe sai da base no CIC, em Curitiba; data e horário são combinados no contato.` },
    { q: `Como evitar confusão de endereço no ${l.name}?`, a: `Informe o município (${c.name}), o bairro, a rua com número e um ponto de referência.${homs.length ? ` Isso é ainda mais importante porque há outro ${l.name} na região.` : ''}` },
    pick([
      { q: `O encanador cobra para avaliar no ${l.name}?`, a: 'Pergunte no contato se a avaliação tem custo para a sua localidade. O valor do serviço é informado antes de começar, e nada é feito sem a sua aprovação.' },
      { q: `Como sei o preço do encanador no ${l.name}?`, a: 'O técnico avalia no local e diz o valor antes de começar. Se a localidade for mais distante, pergunte no contato se há custo de deslocamento.' },
      { q: `Posso mandar foto do problema antes da visita no ${l.name}?`, a: 'Pode e ajuda. Uma foto ou um vídeo curto pelo WhatsApp orienta a conversa inicial; o diagnóstico e o valor saem na avaliação no local.' },
    ], s + 'fq3'),
  ];
  if (perfilOf(loc) === 'rural') {
    faqs.push({ q: `A ADP faz limpeza de fossa no ${l.name}?`, a: 'Sim, a ADP faz limpeza de fossa e de caixa de gordura. Diga no contato o tamanho aproximado da fossa e se há acesso para o caminhão.' });
  }
  return {
    vantagem: vt,
    title: buildTitle(`Encanador ${l.name}, ${c.name}`, vt, 'ADP'),
    description: `Encanador no ${l.name}, em ${c.name}: ${lc(vt.label)}. Vazamento, entupimento e consertos, com dados do lugar. Chame a ADP no WhatsApp (41) 98517-1966.`,
    h1: `Encanador ${l.name}, ${c.name} ${vt.title}`,
    kicker: `${l.name} · ${c.name} · Região Metropolitana`,
    dek: pick(
      [
        `Vazamento ou entupimento ${onde}? Explique no WhatsApp, mande uma foto e combine o horário com a ADP.`,
        `${vt.label}. A ADP atende ${onde}, saindo da base no CIC, em Curitiba.`,
        `Cano estourado, descarga com defeito ou conta de água alta ${onde}? A ADP atende o bairro. Chame no WhatsApp.`,
        `Mora ${onde}? ${vt.label}. Mande mensagem com a rua e o problema e a central combina a visita.`,
      ],
      s + 'dek',
    ),
    whatsappText: `Olá! Achei o site da ADP. Preciso de encanador no ${l.name}, em ${c.name}. O problema é: `,
    materiaTitulo: pick([`${l.name}: o lugar e a cidade`, `Morar no ${l.name}, em ${c.name}`, `${l.name} no mapa de ${c.name}`, `O ${l.name} e uma história de ${c.name}`, `${c.name} vista do ${l.name}`], s + 'mt'),
    materia,
    curiosidades: [],
    fontes,
    numeros,
    perfil: perfilPara(loc),
    passos: passos(loc, onde),
    faqs,
    imageAlt: `Imagem ilustrativa de encanador da ADP em atendimento, para quem mora no ${l.name}, em ${c.name}`,
    ctaMeio: pick([
      `Mora no ${l.name}? Diga "${l.name}, ${c.name}" no WhatsApp e a central combina a visita.`,
      `Problema com água ou esgoto no ${l.name}? Feche o registro e chame a ADP pelo WhatsApp.`,
      `Do ${l.name} para a ADP: mande uma foto do problema no WhatsApp e combine o horário.`,
    ], s + 'cta'),
  };
}

export function whatsappLinkWith(text: string): string {
  return `https://api.whatsapp.com/send?phone=5541985171966&text=${encodeURIComponent(text)}`;
}
