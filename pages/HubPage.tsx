import React from 'react';
import * as HelmetAsync from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Clock, ShieldCheck, Wrench } from 'lucide-react';
import {
  COMPANY_ADDRESS,
  COMPANY_NEIGHBORHOOD,
  COMPANY_CITY,
  COMPANY_STATE,
  COMPANY_POSTAL_CODE,
  PHONE_DISPLAY,
  PHONE_LINK,
  WHATSAPP_DISPLAY,
} from '../constants';

const Helmet = (HelmetAsync.Helmet ?? (HelmetAsync as unknown as { default: typeof HelmetAsync }).default.Helmet);

const BASE = 'https://adpservicos.app.br';
const LOGO = 'https://img.supremasite.com.br/adp/logomarca-adp-encanadores-cic-em-curitiba.webp';
const ADDRESS_LINE = `${COMPANY_ADDRESS}, ${COMPANY_NEIGHBORHOOD}, ${COMPANY_CITY}–${COMPANY_STATE}, CEP ${COMPANY_POSTAL_CODE}`;

function whatsappLink(message: string): string {
  return `https://api.whatsapp.com/send?phone=5541985171966&text=${encodeURIComponent(message)}`;
}

interface FaqItem {
  q: string;
  a: string;
}

interface HubData {
  path: string;
  title: string;
  description: string;
  kicker: string;
  h1: string;
  intro: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
  sections: { heading: string; paragraphs: string[] }[];
  faqs: FaqItem[];
}

const BAIRROS: { name: string; slug: string }[] = [
  { name: 'CIC', slug: 'cic' },
  { name: 'Sítio Cercado', slug: 'sitio-cercado' },
  { name: 'Boqueirão', slug: 'boqueirao' },
  { name: 'Cajuru', slug: 'cajuru' },
  { name: 'Pinheirinho', slug: 'pinheirinho' },
  { name: 'Centro', slug: 'centro' },
  { name: 'Portão', slug: 'portao' },
  { name: 'Santa Felicidade', slug: 'santa-felicidade' },
  { name: 'Água Verde', slug: 'agua-verde' },
  { name: 'Batel', slug: 'batel' },
  { name: 'Xaxim', slug: 'xaxim' },
  { name: 'Uberaba', slug: 'uberaba' },
  { name: 'Tatuquara', slug: 'tatuquara' },
  { name: 'Fazendinha', slug: 'fazendinha' },
  { name: 'Bairro Alto', slug: 'bairro-alto' },
  { name: 'Capão Raso', slug: 'capao-raso' },
];

const CIDADES: { name: string; slug: string }[] = [
  { name: 'São José dos Pinhais', slug: 'sao-jose-dos-pinhais' },
  { name: 'Colombo', slug: 'colombo' },
  { name: 'Pinhais', slug: 'pinhais' },
  { name: 'Araucária', slug: 'araucaria' },
  { name: 'Fazenda Rio Grande', slug: 'fazenda-rio-grande' },
  { name: 'Campo Largo', slug: 'campo-largo' },
  { name: 'Almirante Tamandaré', slug: 'almirante-tamandare' },
  { name: 'Piraquara', slug: 'piraquara' },
];

const SERVICOS: { name: string; slug: string; desc: string }[] = [
  { name: 'Desentupimento de esgoto', slug: 'desentupimento-de-esgoto', desc: 'Pias, ralos, vasos, caixas de gordura e redes coletoras desobstruídos com máquina rotativa, sem quebrar na maioria dos casos.' },
  { name: 'Hidrojateamento', slug: 'hidrojateamento', desc: 'Jato de água em alta pressão para limpar e desincrustar redes de esgoto e galerias.' },
  { name: 'Caça-vazamentos', slug: 'caca-vazamentos', desc: 'Localização de vazamentos não visíveis com geofone eletrônico, sem sair quebrando a parede.' },
  { name: 'Limpeza de fossa', slug: 'limpeza-de-fossa', desc: 'Esgotamento e limpeza de fossas sépticas e caixas de decantação com caminhão auto-vácuo.' },
  { name: 'Limpeza de caixa d’água', slug: 'limpeza-de-caixa-dagua', desc: 'Higienização e desinfecção de reservatórios residenciais, comerciais e de condomínios.' },
  { name: 'Vídeo inspeção', slug: 'video-inspecao', desc: 'Câmera interna na tubulação para diagnosticar obstruções, raízes e defeitos antes de qualquer obra.' },
];

const HUBS: Record<string, HubData> = {
  perto: {
    path: '/desentupidora-perto-de-mim',
    title: 'Desentupidora perto de mim em Curitiba | ADP Serviços',
    description: 'Procurando uma desentupidora perto de você em Curitiba ou na Região Metropolitana? A ADP atende do CIC a todos os bairros, com avaliação no local e valor informado antes de começar.',
    kicker: 'Desentupidora perto de mim · Curitiba e Região Metropolitana',
    h1: 'Desentupidora perto de mim: atendimento em Curitiba e Região Metropolitana',
    intro: [
      'Quando a pia transborda, o ralo volta ou o vaso não desce, a busca é sempre a mesma: uma desentupidora perto de mim, que chegue logo e resolva sem enrolação. A ADP Desentupidora tem base no CIC, na Rua Luiz Maltaca, 36, e de lá as equipes atendem todos os bairros de Curitiba e as cidades da Região Metropolitana.',
      'Perto, para a gente, não é só distância no mapa: é você falar direto com a central, informar seu bairro e o problema, receber uma previsão de chegada combinada conforme a localização e a agenda, e saber o valor do serviço antes de qualquer procedimento começar. Sem surpresa depois que o serviço já foi feito.',
    ],
    image: 'https://img.supremasite.com.br/adp/blog-chegada-40-minutos-desentupidora-rapida-curitiba-16-96.jpg',
    imageAlt: 'Equipe de desentupidora a caminho de atendimento em Curitiba',
    whatsappMessage: 'Olá! Procurei uma desentupidora perto de mim e achei o site da ADP. Preciso de atendimento, pode me ajudar?',
    sections: [
      {
        heading: 'Como funciona o atendimento perto de você',
        paragraphs: [
          'Você chama no WhatsApp (41) 98517-1966 ou liga para (41) 3345-1194, conta o que está acontecendo — pia entupida, ralo voltando, esgoto retornando, mau cheiro, caixa de gordura cheia — e informa o bairro ou a cidade. Com essas informações, a central verifica a equipe mais próxima da sua região e combina a previsão de chegada.',
          'No local, o técnico avalia a tubulação, identifica onde está a obstrução e explica o método indicado: máquina rotativa com cabos de aço, hidrojateamento ou vídeo inspeção, conforme o caso. O orçamento é informado antes de iniciar, e o serviço só começa com a sua aprovação. Ao final, são feitos testes de escoamento na sua presença.',
        ],
      },
      {
        heading: 'Desentupidora perto de mim nos bairros de Curitiba',
        paragraphs: [
          'Atendemos residências, comércios, restaurantes, condomínios e indústrias em toda a capital: no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba e em todos os demais bairros. Cada bairro tem uma página própria aqui no site, com orientações para a sua região — é só escolher abaixo.',
          'Na Região Metropolitana, atendemos São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura. Para localidades mais distantes, o atendimento pode ser programado conforme a rota do dia.',
        ],
      },
      {
        heading: 'Quanto custa uma desentupidora perto de mim?',
        paragraphs: [
          'O valor depende do que a avaliação encontra: extensão e diâmetro da tubulação, tipo de obstrução, acesso ao ponto entupido e equipamento necessário. Por isso, desconfie de preço fechado por telefone sem ninguém ver o problema — e também de quem só fala o valor depois de terminar.',
          'Na ADP, o técnico avalia no local e informa o orçamento claro antes de começar qualquer procedimento. Você aprova, a gente executa, testa o escoamento com você e registra o atendimento em ordem de serviço. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal.',
        ],
      },
      {
        heading: 'Sinais de que você precisa chamar agora',
        paragraphs: [
          'Água voltando pelo ralo do banheiro ou da área de serviço, vaso sanitário borbulhando, pia que escoa cada vez mais devagar, mau cheiro persistente vindo dos ralos e caixa de gordura transbordando são sinais de obstrução na rede — e eles pioram com o tempo, não melhoram sozinhos.',
          'Enquanto a equipe não chega, evite jogar produtos químicos no encanamento: além de perigosos, eles podem danificar a tubulação e dificultar o trabalho da máquina. Feche o registro se houver vazamento, não use o ponto entupido e, se houver retorno de esgoto, evite contato com a água.',
        ],
      },
    ],
    faqs: [
      { q: 'Vocês atendem perto do meu bairro em Curitiba?', a: 'Sim. A base da ADP fica no CIC e as equipes atendem todos os bairros de Curitiba e as cidades da Região Metropolitana. Informe seu bairro no WhatsApp (41) 98517-1966 para receber a previsão de chegada conforme a localização e a agenda.' },
      { q: 'Quanto tempo demora para a desentupidora chegar?', a: 'A previsão de chegada é combinada quando você chama, conforme a distância e a agenda do dia — não prometemos um prazo fixo para toda a cidade. Informe endereço, acesso e urgência para a central consultar a equipe mais próxima.' },
      { q: 'Precisa quebrar piso ou parede para desentupir?', a: 'Na maioria dos casos, não. As máquinas rotativas entram por ralos, vasos e caixas de inspeção e contornam as curvas da tubulação. Se a avaliação indicar um cano rompido ou deformado, a equipe explica a situação antes de qualquer abertura.' },
      { q: 'O valor é informado antes do serviço?', a: 'Sim. O técnico avalia no local, explica o método indicado e informa o orçamento antes de iniciar. O serviço só começa com a sua aprovação, e ao final são feitos testes de escoamento na sua presença.' },
      { q: 'Quais serviços a ADP faz além de desentupimento?', a: 'Limpeza de fossa, caça-vazamentos com geofone, hidrojateamento, limpeza de caixa d’água e vídeo inspeção de tubulações, além do desentupimento de esgoto, pias, ralos e vasos.' },
    ],
  },
  encanador24h: {
    path: '/encanador-24h-curitiba',
    title: 'Encanador 24h em Curitiba — emergência | ADP Serviços',
    description: 'Encanador 24h em Curitiba para emergências: esgoto voltando, vazamento, vaso e pia entupidos. Chame a ADP no WhatsApp (41) 98517-1966 e consulte a disponibilidade da equipe.',
    kicker: 'Encanador 24h · Emergência hidráulica em Curitiba',
    h1: 'Encanador 24h em Curitiba para emergências hidráulicas',
    intro: [
      'Esgoto voltando pelo ralo de madrugada, vazamento molhando o apartamento, vaso transbordando com visita em casa: emergência hidráulica não escolhe horário. Se você procurou por encanador 24h em Curitiba, a ADP Desentupidora mantém suporte voltado a atendimentos emergenciais na capital e na Região Metropolitana, conforme a escala e a disponibilidade das equipes.',
      'O caminho mais rápido é chamar no WhatsApp (41) 98517-1966 ou ligar para (41) 3345-1194, informar o bairro, o problema e a urgência. A central verifica a equipe disponível e combina a previsão de chegada — sem promessa vazia de prazo fixo, e com o valor do serviço informado antes de começar.',
    ],
    image: 'https://img.supremasite.com.br/adp/blog-chegada-40-minutos-desentupidora-rapida-curitiba-16-95.jpg',
    imageAlt: 'Encanador de emergência atendendo chamado noturno em Curitiba',
    whatsappMessage: 'Olá! Preciso de um encanador 24h em Curitiba, é uma emergência. Podem me atender?',
    sections: [
      {
        heading: 'O que é uma emergência de encanador 24h',
        paragraphs: [
          'Retorno de esgoto dentro de casa, vazamento ativo que não para, caixa d’água transbordando, vaso sanitário entupido em imóvel com um único banheiro e pia de restaurante parada em horário de movimento são situações que não podem esperar o próximo dia útil. É para esses casos que existe o atendimento emergencial.',
          'Já um ralo escoando devagar, sem retorno e sem mau cheiro forte, costuma poder ser agendado em horário comercial — o que muitas vezes sai mais vantajoso para você. Ao chamar, descreva os sintomas com sinceridade: a central orienta se é caso de emergência ou de atendimento programado.',
        ],
      },
      {
        heading: 'O que fazer enquanto o encanador não chega',
        paragraphs: [
          'Se houver vazamento, feche o registro geral do imóvel. Se o esgoto estiver voltando, pare de usar pias, vasos e chuveiro, porque cada descarga empurra mais água para o ponto de retorno. Evite contato com água de esgoto e afaste crianças e animais do local.',
          'Não jogue soda cáustica ou outros produtos químicos no encanamento: além do risco de queimadura, eles podem danificar a tubulação e tornar o desentupimento mais difícil e mais caro. Se souber onde fica a caixa de inspeção ou a caixa de gordura, deixe o acesso livre para a equipe.',
        ],
      },
      {
        heading: 'Encanadores para todos os bairros e cidades da região',
        paragraphs: [
          'Com base no CIC, na Rua Luiz Maltaca, 36, os encanadores da ADP atendem toda Curitiba — no Centro, no Batel, no Água Verde, no Portão, no Boqueirão, no Cajuru, no Sítio Cercado, no Pinheirinho, no Santa Felicidade e nos demais bairros — e também a Região Metropolitana, incluindo São José dos Pinhais, Colombo, Pinhais e Araucária.',
          'Condomínios, restaurantes, mercados, clínicas e indústrias também podem chamar: a equipe registra o atendimento em ordem de serviço e emite nota fiscal para empresas e síndicos que precisam comprovar o serviço.',
        ],
      },
      {
        heading: 'Quanto custa um encanador 24h em Curitiba?',
        paragraphs: [
          'O valor de um atendimento emergencial depende do problema encontrado, do equipamento necessário e do acesso à tubulação. Por isso, a ADP avalia no local e informa o orçamento antes de iniciar qualquer procedimento — inclusive à noite e em fins de semana. Você só aprova se concordar.',
          'Desconfie de quem passa preço fechado sem avaliar ou de quem só revela o valor com o serviço já feito. Transparência antes de começar é a regra aqui: método explicado, valor informado, teste de escoamento ao final e registro do atendimento.',
        ],
      },
    ],
    faqs: [
      { q: 'Vocês atendem emergência de madrugada e em fim de semana?', a: 'A ADP mantém suporte voltado a atendimentos emergenciais em Curitiba e Região Metropolitana, conforme a escala e a disponibilidade das equipes. Chame no WhatsApp (41) 98517-1966 informando bairro e urgência para consultar a disponibilidade do momento.' },
      { q: 'Quanto tempo o encanador leva para chegar?', a: 'A previsão de chegada é combinada no chamado, conforme a localização e a agenda da equipe — não prometemos prazo fixo para toda a cidade. Quanto mais cedo você chamar e mais completa for a descrição do problema, mais rápido a central consegue organizar o atendimento.' },
      { q: 'O preço da emergência é informado antes?', a: 'Sim. O técnico avalia no local e informa o orçamento antes de iniciar, também em atendimentos noturnos e de fim de semana. O serviço só começa com a sua aprovação.' },
      { q: 'Quais emergências vocês resolvem?', a: 'Retorno de esgoto, desentupimento de vasos, pias e ralos, caixa de gordura transbordando, vazamentos localizados com geofone, limpeza de fossa e hidrojateamento de redes. Se o problema for da rede pública, a equipe orienta você a acionar a concessionária.' },
      { q: 'Atendem condomínios e empresas?', a: 'Sim. Atendemos residências, condomínios, restaurantes, comércios e indústrias, com ordem de serviço e nota fiscal para quem precisa comprovar o atendimento.' },
    ],
  },
};

function HubPage({ data }: { data: HubData }) {
  const url = BASE + data.path;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: data.title,
        description: data.description,
        url,
        inLanguage: 'pt-BR',
        isPartOf: { '@type': 'WebSite', name: 'ADP Serviços', url: BASE + '/' },
      },
      {
        '@type': 'Plumber',
        name: 'ADP Desentupidora',
        url: BASE + '/',
        telephone: '+55 41 3345-1194',
        email: 'contato@adpservicos.app.br',
        address: {
          '@type': 'PostalAddress',
          streetAddress: COMPANY_ADDRESS,
          addressLocality: COMPANY_CITY,
          addressRegion: COMPANY_STATE,
          postalCode: COMPANY_POSTAL_CODE,
          addressCountry: 'BR',
        },
        areaServed: ['Curitiba', ...CIDADES.map((c) => c.name)],
      },
      {
        '@type': 'FAQPage',
        mainEntity: data.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: BASE + '/' },
          { '@type': 'ListItem', position: 2, name: data.h1, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{data.title}</title>
        <meta name="description" content={data.description} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={data.title} />
        <meta property="og:description" content={data.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={data.image} />
        <meta property="og:image:alt" content={data.imageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(graph)}</script>
      </Helmet>

      <article className="mx-auto max-w-4xl px-5 py-12 leading-relaxed text-slate-900 lg:py-16">
        <nav aria-label="Caminho da página" className="mb-5 text-sm text-slate-700">
          <Link className="underline" to="/">Início</Link> / <span aria-current="page">{data.kicker}</span>
        </nav>
        <p className="mb-3 text-sm font-bold uppercase tracking-wide text-red-700">{data.kicker}</p>
        <h1 className="mb-5 text-4xl font-black leading-tight lg:text-5xl">{data.h1}</h1>
        {data.intro.map((p) => (
          <p key={p.slice(0, 40)} className="mb-4 text-lg text-slate-800">{p}</p>
        ))}

        <div className="my-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink(data.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-4 text-lg font-bold text-white shadow-sm transition hover:bg-emerald-800"
          >
            <MessageCircle size={22} /> Chamar no WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a
            href={PHONE_LINK}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-6 py-4 text-lg font-bold text-white shadow-sm transition hover:bg-red-800"
          >
            <Phone size={22} /> Ligar {PHONE_DISPLAY}
          </a>
        </div>

        <figure className="my-7 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <img className="block h-auto w-full" src={data.image} alt={data.imageAlt} width={1280} height={720} loading="eager" decoding="async" />
          <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-slate-900 px-4 py-3 text-sm font-semibold text-white">
            <img src={LOGO} alt="ADP Desentupidora" width={44} height={44} className="h-11 w-11 rounded-full bg-white object-contain p-1" loading="lazy" decoding="async" />
            <span>ADP Desentupidora · WhatsApp {WHATSAPP_DISPLAY} · {PHONE_DISPLAY}</span>
            <span className="inline-flex items-center gap-1"><MapPin size={16} /> {ADDRESS_LINE}</span>
          </figcaption>
        </figure>

        <ul className="my-7 grid gap-4 sm:grid-cols-3">
          <li className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <Clock className="mb-2 text-red-700" size={26} />
            <strong className="block">Previsão combinada no chamado</strong>
            Informe bairro e urgência e receba a previsão de chegada conforme a rota e a agenda.
          </li>
          <li className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <ShieldCheck className="mb-2 text-red-700" size={26} />
            <strong className="block">Valor antes de começar</strong>
            Avaliação no local e orçamento informado antes de qualquer procedimento.
          </li>
          <li className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <Wrench className="mb-2 text-red-700" size={26} />
            <strong className="block">Sem quebrar na maioria dos casos</strong>
            Máquina rotativa, hidrojateamento e vídeo inspeção pelos acessos existentes.
          </li>
        </ul>

        {data.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="mb-4 mt-10 text-3xl font-bold">{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="mb-3 text-lg text-slate-800">{p}</p>
            ))}
          </section>
        ))}

        <h2 className="mb-4 mt-10 text-3xl font-bold">Serviços de desentupidora e encanadores</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {SERVICOS.map((s) => (
            <li key={s.slug} className="rounded-xl border border-slate-200 bg-white p-5">
              <Link to={`/servicos/${s.slug}`} className="text-xl font-bold text-red-800 underline underline-offset-2">{s.name}</Link>
              <p className="mt-1 text-slate-700">{s.desc}</p>
            </li>
          ))}
        </ul>

        <h2 className="mb-4 mt-10 text-3xl font-bold">Atendimento nos bairros de Curitiba</h2>
        <p className="mb-4 text-lg text-slate-800">
          Escolha o seu bairro para ver a página de atendimento da sua região, ou veja a{' '}
          <Link to="/cobertura" className="font-bold text-red-800 underline underline-offset-2">área de cobertura completa</Link>{' '}
          e o <Link to="/mapa-do-site" className="font-bold text-red-800 underline underline-offset-2">mapa do site</Link> com todas as localidades.
        </p>
        <ul className="flex flex-wrap gap-2">
          {BAIRROS.map((b) => (
            <li key={b.slug}>
              <Link to={`/local/bairro/${b.slug}`} className="inline-block rounded-full border border-slate-300 bg-slate-50 px-4 py-2 font-semibold text-slate-900 transition hover:border-red-700 hover:text-red-800">
                Desentupidora no {b.name}
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mb-4 mt-10 text-3xl font-bold">Atendimento na Região Metropolitana</h2>
        <ul className="flex flex-wrap gap-2">
          {CIDADES.map((c) => (
            <li key={c.slug}>
              <Link to={`/local/cidade/${c.slug}`} className="inline-block rounded-full border border-slate-300 bg-slate-50 px-4 py-2 font-semibold text-slate-900 transition hover:border-red-700 hover:text-red-800">
                Desentupidora em {c.name}
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mb-4 mt-10 text-3xl font-bold">Perguntas frequentes</h2>
        <div className="space-y-4">
          {data.faqs.map((f) => (
            <section key={f.q} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="mb-2 text-xl font-bold">{f.q}</h3>
              <p className="text-slate-800">{f.a}</p>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-slate-900 p-6 text-white">
          <h2 className="mb-2 text-2xl font-bold">Precisa de uma desentupidora agora?</h2>
          <p className="mb-4 text-lg">
            Chame a ADP no WhatsApp {WHATSAPP_DISPLAY} ou ligue para {PHONE_DISPLAY}. Base na {ADDRESS_LINE}. Avaliação no local e valor informado antes de começar.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={whatsappLink(data.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-lg font-bold text-white transition hover:bg-emerald-700">
              <MessageCircle size={22} /> WhatsApp {WHATSAPP_DISPLAY}
            </a>
            <a href={PHONE_LINK} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-lg font-bold text-slate-900 transition hover:bg-slate-100">
              <Phone size={22} /> Ligar {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        <p className="mt-8 text-slate-700">
          Veja também: <Link to="/desentupidora-curitiba" className="font-bold text-red-800 underline underline-offset-2">Desentupidora em Curitiba</Link> ·{' '}
          <Link to="/como-funciona" className="font-bold text-red-800 underline underline-offset-2">Como funciona o atendimento</Link> ·{' '}
          <Link to="/duvidas" className="font-bold text-red-800 underline underline-offset-2">Dúvidas frequentes</Link>
        </p>
      </article>
    </>
  );
}

export function DesentupidoraPertoDeMim() {
  return <HubPage data={HUBS.perto} />;
}

export function Encanador24hCuritiba() {
  return <HubPage data={HUBS.encanador24h} />;
}
