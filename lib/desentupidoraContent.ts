/**
 * Bloco de matéria das páginas de desentupidora por localidade (20/12/2026).
 * Usa os mesmos dados conferidos das páginas de encanador, com texto próprio e foco em esgoto,
 * para que as duas páginas da mesma localidade não repitam os mesmos parágrafos.
 */
import { EncanadorLocation, findEncanadorLocation, getEncanadorLocations, hashStr, vantagemFor } from './encanadorContent';

export interface DesentVantagem {
  key: '24h' | 'semquebra' | 'orcamento' | 'hidrojato' | 'perto';
  title: string;
  label: string;
}

const DV: Record<DesentVantagem['key'], DesentVantagem> = {
  '24h': { key: '24h', title: '24 Horas', label: 'Atendimento 24 horas' },
  semquebra: { key: 'semquebra', title: 'Sem Quebrar Piso', label: 'Desentupimento pelos acessos que já existem, sem quebrar na maioria dos casos' },
  orcamento: { key: 'orcamento', title: 'com Orçamento Antes', label: 'Valor informado antes de começar' },
  hidrojato: { key: 'hidrojato', title: 'com Hidrojateamento', label: 'Máquina rotativa e hidrojateamento conforme o caso' },
  perto: { key: 'perto', title: 'Perto da Base no CIC', label: 'Equipe saindo da base no CIC' },
};

const pick = <T,>(arr: T[], seed: string): T => arr[hashStr(seed) % arr.length];

/** Vantagem da desentupidora, sempre diferente da usada na página de encanador do mesmo lugar. */
export function desentVantagemFor(loc: EncanadorLocation): DesentVantagem {
  const enc = vantagemFor(loc).key;
  if (loc.kind === 'bairro' && (loc.slug === 'cic' || loc.bairro!.kmCic <= 4) && enc !== 'perto') return DV.perto;
  const pool: DesentVantagem['key'][] = ['24h', 'semquebra', 'orcamento', 'hidrojato', '24h'];
  const start = hashStr('desent-' + loc.path) % pool.length;
  for (let i = 0; i < pool.length; i++) {
    const k = pool[(start + i) % pool.length];
    if (k !== enc) return DV[k];
  }
  return DV.orcamento;
}

export const ESGOTO_CURITIBA = {
  texto: 'Curitiba tem 97,17% da população atendida por coleta de esgoto, a 3ª melhor marca entre as capitais no Censo 2022, segundo a Prefeitura.',
  url: 'https://www.curitiba.pr.gov.br/noticias/censo-2022-coloca-curitiba-entre-as-melhores-capitais-em-coleta-de-esgoto-e-de-residuos/72366',
  label: 'Prefeitura de Curitiba, 23/02/2024',
};

export interface DesentMateria {
  vantagem: DesentVantagem;
  title: string;
  h1: string;
  titulo: string;
  paragrafos: string[];
  curiosidade?: string;
  dicasTitulo: string;
  dicas: string[];
  fontes: { label: string; url: string }[];
  whatsappText: string;
  encanadorPath?: string;
  encanadorLabel?: string;
}

const DICAS = [
  'Óleo de cozinha vai num pote fechado para a reciclagem, nunca na pia.',
  'Fio dental, cotonete e lenço umedecido entopem o vaso, mesmo os que dizem "descartável".',
  'Ralinho com tela na pia da cozinha segura restos de comida antes que cheguem ao cano.',
  'Cabelo no ralo do box é a causa mais comum de banho com água empoçada.',
  'Soda cáustica pode queimar a pele e danificar o cano de PVC; não use para desentupir.',
  'Caixa de gordura precisa de limpeza periódica, antes de transbordar.',
  'Se o vaso borbulha quando a pia escoa, o problema pode estar no ramal, não no vaso.',
  'Mau cheiro em ralo pouco usado costuma ser falta de água no sifão: deixe correr um pouco de água.',
  'Depois de chuva forte, caixa de inspeção cheia pode indicar entupimento na saída para a rua.',
];

function dicasPara(seed: string): string[] {
  const h = hashStr(seed);
  const out: string[] = [];
  for (let k = 0; out.length < 4 && k < DICAS.length; k++) {
    const d = DICAS[(h + k * 2) % DICAS.length];
    if (!out.includes(d)) out.push(d);
  }
  return out;
}

/** Curiosidade que se entende sozinha (sem "essa", "ele" etc. apontando para o texto anterior). */
const autonoma = (arr: string[]): string | undefined =>
  arr.find((c) => !/^(É |Deixaram|Da mesma|Uma das|Feita|A família|A instituição|A leiteria|A propriedade|A cruz|Os pinheiros)|\b(essa|esse|esta|este|isso|desse|dessa|ele|ela|eles|elas|ali|lá|a colônia|o sítio)\b/i.test(c));

const lista = (a: string[]) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} e ${a[a.length - 1]}`);

export function buildDesentMateria(loc: EncanadorLocation): DesentMateria {
  const vt = desentVantagemFor(loc);
  const s = 'd-' + loc.path;
  if (loc.kind === 'bairro') {
    const b = loc.bairro!;
    const viz = b.vizinhos.slice(0, 4).map((v) => v.name);
    const paragrafos = [
      pick(
        [
          `Para quem mora no ${b.name}, esgoto entupido é daqueles problemas que chegam sem aviso: a pia que para no meio da louça, o ralo que devolve água no banho, o vaso que sobe. Esta página junta o que interessa ao morador do bairro e o caminho mais curto até a solução.`,
          `O ${b.name} tem ruas, casas e histórias próprias, mas o susto do esgoto entupido é igual em qualquer lugar. Aqui você encontra um pouco sobre o bairro e o que fazer quando o cano trava.`,
          `Entupimento não escolhe bairro, mas cada bairro tem o seu jeito. No ${b.name}, a ADP atende casas, prédios e comércios saindo da base no CIC.`,
          `Quem vive no ${b.name} sabe o transtorno que é um ralo ou um vaso entupido em dia de semana. Reunimos dados do bairro, dicas para evitar o problema e o contato direto da equipe.`,
        ],
        s + 'ab',
      ),
    ];
    if (b.lugares.length >= 2) {
      paragrafos.push(
        pick(
          [
            `Nomes como ${lista(b.lugares.slice(0, 3))} fazem parte da história do ${b.name} e ajudam a localizar o endereço na hora do atendimento.`,
            `Quem conhece o ${b.name} reconhece referências como ${lista(b.lugares.slice(0, 3))}. Citar uma delas no contato ajuda a equipe a chegar.`,
          ],
          s + 'lg',
        ),
      );
    }
    const regional = b.regional && !b.regional.includes('parte') ? `Regional ${b.regional}` : b.regional ? `regionais ${b.regional}` : '';
    paragrafos.push(
      pick(
        [
          `${regional ? `O bairro faz parte da ${regional} da Prefeitura e` : 'O bairro'} tem como vizinhos ${lista(viz)}. ${b.kmCic ? `Do centro do ${b.name} ao centro da CIC, onde está a base da ADP, são ${b.kmCic.toLocaleString('pt-BR')} km em linha reta.` : 'A base da ADP fica no próprio bairro.'}`,
          `${b.kmCic ? `São ${b.kmCic.toLocaleString('pt-BR')} km em linha reta entre o centro do ${b.name} e o centro da CIC, onde a ADP mantém a base.` : 'A ADP tem a base no próprio bairro, na Rua Luiz Maltaca, 36.'} Em volta ficam ${lista(viz)}${regional ? `, e o bairro é da ${regional}` : ''}.`,
        ],
        s + 'rg',
      ),
    );
    paragrafos.push(`${ESGOTO_CURITIBA.texto} Rede boa na rua não impede entupimento dentro do imóvel: é no trecho da casa até a calçada que a maioria dos problemas aparece.`);
    const enc = findEncanadorLocation(b.slug);
    const fontes = [ESGOTO_CURITIBA as { label: string; url: string }];
    if (b.curiosidades.length) fontes.unshift({ label: b.fonte.label, url: b.fonte.url });
    return {
      vantagem: vt,
      title: `Desentupidora ${b.name} ${vt.title} | Curitiba | ADP`.length <= 62 ? `Desentupidora ${b.name} ${vt.title} | Curitiba | ADP` : `Desentupidora ${b.name} ${vt.title} | ADP`,
      h1: `Desentupidora ${b.name} ${vt.title}`,
      titulo: pick([`Morar no ${b.name} e manter o esgoto andando`, `${b.name}: o bairro, o esgoto e o que fazer quando entope`, `O que todo morador do ${b.name} deveria saber sobre entupimento`, `${b.name} por dentro: bairro, vizinhos e esgoto`], s + 'tt'),
      paragrafos,
      curiosidade: autonoma(b.curiosidades),
      dicasTitulo: pick([`Dicas para não entupir o cano em casa`, `O que evita a maioria dos entupimentos`, `Pequenos cuidados que poupam uma visita`], s + 'dt'),
      dicas: dicasPara(s),
      fontes,
      whatsappText: `Olá! Achei o site da ADP. Preciso de desentupidora no bairro ${b.name}, em Curitiba. O que está entupido: `,
      encanadorPath: enc?.path,
      encanadorLabel: `De onde vem o nome ${b.name}? A história está na página Encanador ${b.name}.`,
    };
  }
  if (loc.kind === 'cidade') {
    const c = loc.cidade!;
    const cur = c.curiosidades.length ? c.curiosidades[c.curiosidades.length - 1] : undefined;
    const paragrafos = [
      pick(
        [
          `Em ${c.name}, como em qualquer cidade, o entupimento costuma aparecer na pior hora. A ADP atende o município saindo da base no CIC, em Curitiba, e esta página reúne o que o morador precisa saber.`,
          `Morar em ${c.name} é ter a capital ao lado e uma história própria. Quando o esgoto trava, a ADP atende a cidade com equipe que sai do CIC, em Curitiba.`,
        ],
        s + 'ab',
      ),
    ];
    if (c.pop) paragrafos.push(`${c.name} tinha ${c.pop >= 100000 ? `cerca de ${Math.round(c.pop / 1000)} mil` : `cerca de ${(Math.round(c.pop / 100) / 10).toLocaleString('pt-BR')} mil`} moradores no Censo 2022${c.gentilico ? `; quem nasce lá é ${c.gentilico}` : ''}.`);
    paragrafos.push(`A sede do município fica a ${c.kmCic.toLocaleString('pt-BR')} km em linha reta do centro da CIC. O horário de atendimento é combinado no contato, conforme a localização e a agenda.`);
    const enc = findEncanadorLocation(c.slug);
    return {
      vantagem: vt,
      title: `Desentupidora ${c.name} ${vt.title} | ADP`,
      h1: `Desentupidora ${c.name} ${vt.title}`,
      titulo: pick([`${c.name}: a cidade e o que fazer quando o esgoto entope`, `Desentupimento em ${c.name}: o que o morador precisa saber`], s + 'tt'),
      paragrafos,
      curiosidade: cur?.texto,
      dicasTitulo: 'Dicas para não entupir o cano em casa',
      dicas: dicasPara(s),
      fontes: cur?.fonte ? [{ label: 'IBGE, histórico do município', url: cur.fonte }] : [],
      whatsappText: `Olá! Achei o site da ADP. Preciso de desentupidora em ${c.name}. Bairro: `,
      encanadorPath: enc?.path,
      encanadorLabel: `Mais história de ${c.name} e os bairros da cidade na página Encanador ${c.name}.`,
    };
  }
  const c = loc.cidade!;
  const l = loc.locality!;
  const inv = loc.inventory!;
  const idx = inv.localities.findIndex((x) => x.slug === l.slug);
  const cur = c.curiosidades.length ? c.curiosidades[((idx < 0 ? 0 : idx) + 1) % c.curiosidades.length] : undefined;
  const homs = getEncanadorLocations().filter((x) => x.path !== loc.path && x.kind !== 'cidade' && x.slug === loc.slug);
  const paragrafos = [
    pick(
      [
        `No ${l.name}, em ${c.name}, um esgoto entupido atrapalha a casa inteira. A ADP atende a localidade com equipe que sai da base no CIC, em Curitiba.`,
        `Quem mora no ${l.name} conhece bem o caminho até o centro de ${c.name}. Para desentupir pia, ralo, vaso ou esgoto, o caminho mais curto é chamar a ADP pelo WhatsApp.`,
        `O ${l.name} é um dos lugares de ${c.name} atendidos pela ADP. Antes do contato, separe o endereço completo e, se puder, uma foto do ponto entupido.`,
      ],
      s + 'ab',
    ),
  ];
  if (cur) paragrafos.push(`Você sabia? ${cur.texto}`);
  if (homs.length) paragrafos.push(`${homs.length > 1 ? `Há outros lugares chamados ${l.name}` : `Há outro ${l.name}`} na região (${homs.map((h) => h.cityName).join(', ')}). No contato, diga sempre "${l.name}, ${c.name}".`);
  const enc = findEncanadorLocation(loc.citySlug, loc.slug);
  return {
    vantagem: vt,
    title: `Desentupidora ${l.name}, ${c.name} ${vt.title} | ADP`.length <= 68 ? `Desentupidora ${l.name}, ${c.name} ${vt.title} | ADP` : `Desentupidora ${l.name}, ${c.name} | ADP`,
    h1: `Desentupidora ${l.name}, ${c.name} ${vt.title}`,
    titulo: pick([`${l.name}, ${c.name}: o que fazer quando entope`, `Desentupimento no ${l.name}: guia rápido do morador`, `${l.name} e o esgoto de casa`], s + 'tt'),
    paragrafos,
    dicasTitulo: pick(['Dicas para não entupir o cano em casa', 'Cuidados simples que evitam entupimento'], s + 'dt'),
    dicas: dicasPara(s),
    fontes: [{ label: inv.sourceLabel, url: inv.sourceUrl }, ...(cur?.fonte ? [{ label: 'IBGE, histórico do município', url: cur.fonte }] : [])],
    whatsappText: `Olá! Achei o site da ADP. Preciso de desentupidora no ${l.name}, em ${c.name}. O que está entupido: `,
    encanadorPath: enc?.path,
    encanadorLabel: `Precisa de encanador no ${l.name}? Veja a página Encanador ${l.name}.`,
  };
}

/** Bairros da RMC com página de desentupidora (todos os do inventário, menos a sede). */
export function desentRmcLocations(): EncanadorLocation[] {
  return getEncanadorLocations().filter((l) => l.kind === 'rmc');
}
