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

  valor: {
    path: '/quanto-custa-desentupidora-curitiba',
    title: 'Quanto custa uma desentupidora em Curitiba? | ADP Serviços',
    description: 'Quanto custa desentupir pia, vaso, ralo ou esgoto em Curitiba? Entenda o que forma o valor, sem preço inventado: a ADP avalia no local e informa o orçamento antes de começar.',
    kicker: 'Quanto custa · Desentupidora em Curitiba',
    h1: 'Quanto custa uma desentupidora em Curitiba?',
    intro: [
      'Quem pesquisa "quanto custa uma desentupidora" quer uma resposta direta — e a resposta honesta é: depende do que a avaliação encontra. Um ralo de banheiro obstruído com cabelo e sabão não é o mesmo serviço que uma rede de esgoto tomada por raízes ou uma caixa de gordura de restaurante. Qualquer preço fechado passado por telefone, sem ninguém ver a tubulação, é chute — e chute em emergência costuma virar surpresa na hora de pagar.',
      'Na ADP Desentupidora, com base no CIC, na Rua Luiz Maltaca, 36, o técnico avalia no local, explica o método indicado e informa o orçamento antes de qualquer procedimento começar. Você aprova, a gente executa e testa o escoamento na sua presença. Nesta página você entende o que forma o valor e como comparar orçamentos sem cair em armadilha.',
    ],
    image: 'https://img.supremasite.com.br/adp/blog-chegada-40-minutos-desentupidora-rapida-curitiba-16-91.jpg',
    imageAlt: 'Encanador apresentando orçamento de desentupimento em Curitiba',
    whatsappMessage: 'Olá! Quero saber quanto custa o serviço de desentupidora. Pode me passar uma avaliação?',
    sections: [
      {
        heading: 'O que forma o valor do desentupimento',
        paragraphs: [
          'Cinco fatores pesam no orçamento: o ponto entupido (pia, vaso, ralo, caixa de gordura ou rede coletora), a extensão e o diâmetro da tubulação, o tipo de obstrução (gordura, cabelo, papel, raízes, objetos), o acesso ao local — caixa de inspeção visível facilita, tubulação enterrada sem acesso exige mais trabalho — e o equipamento necessário, da máquina rotativa ao hidrojateamento e à vídeo inspeção.',
          'Também contam a distância até o endereço e o horário do atendimento: um chamado emergencial de madrugada mobiliza equipe fora do horário comercial. Por isso, ao chamar no WhatsApp (41) 98517-1966, descreva os sintomas, o bairro e se há retorno de esgoto: quanto mais completa a descrição, mais precisa a orientação inicial da central.',
        ],
      },
      {
        heading: 'Por que desconfiar de preço fechado por telefone',
        paragraphs: [
          'Empresas sérias não fecham valor sem avaliar, porque o problema real só aparece no local: às vezes o "entupimento simples" é uma caixa de gordura saturada; outras, o retorno no ralo vem de um cano deformado. Quem promete um valor fixo sem ver tende a compensar depois, cobrando adicionais que não foram combinados.',
          'O caminho seguro é o inverso: avaliação no local, método explicado, orçamento informado antes de começar e registro em ordem de serviço. Se o valor não couber no seu bolso, você não é obrigado a aprovar — o importante é decidir com a informação na mão, não com o serviço já feito.',
        ],
      },
      {
        heading: 'Como economizar sem piorar o problema',
        paragraphs: [
          'Chame cedo: obstrução parcial, com escoamento lento, costuma ser mais simples de resolver do que retorno total de esgoto. Evite produtos químicos e água fervente em tubulação de PVC — além do risco, eles podem danificar o encanamento e encarecer o reparo. Não tente desmontar sifões e conexões se não tiver prática: um vazamento criado na tentativa vira um segundo serviço.',
          'Para condomínios, restaurantes e comércios, a manutenção preventiva — limpeza programada de caixa de gordura e inspeção periódica da rede — evita a emergência em horário de movimento, que é o cenário mais caro e mais estressante. A ADP atende residências e empresas em toda Curitiba e na Região Metropolitana, com nota fiscal para quem precisa comprovar.',
        ],
      },
      {
        heading: 'Formas de pagamento e o que está incluído',
        paragraphs: [
          'O orçamento informado antes do início é o valor do serviço combinado: avaliação, execução com o equipamento indicado e testes de escoamento ao final, na sua presença. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal.',
          'Se durante a execução a equipe encontrar algo diferente do avaliado — por exemplo, um cano rompido que exige abertura — o trabalho para e a nova situação é explicada e orçada antes de continuar. Nada é feito sem a sua aprovação.',
        ],
      },
    ],
    faqs: [
      { q: 'Vocês passam o preço pelo WhatsApp?', a: 'A central orienta pelo WhatsApp (41) 98517-1966 a partir da descrição do problema, mas o valor final é informado após a avaliação no local, antes de começar o serviço. Preço fechado sem avaliar costuma gerar surpresa depois.' },
      { q: 'A avaliação tem custo?', a: 'Informe seu bairro e o problema ao chamar: a central explica as condições da visita e do orçamento antes do deslocamento, sem compromisso de aprovar o serviço.' },
      { q: 'O que mais influencia o valor?', a: 'O ponto entupido, a extensão e o diâmetro da tubulação, o tipo de obstrução, o acesso ao local, o equipamento necessário, a distância e o horário do atendimento.' },
      { q: 'Vocês aceitam cartão e PIX?', a: 'Sim: PIX, cartão de crédito ou débito e dinheiro. Condomínios e empresas podem solicitar nota fiscal e registro em ordem de serviço.' },
      { q: 'Se eu não aprovar o orçamento, sou obrigado a fazer?', a: 'Não. O orçamento é informado antes de qualquer procedimento e o serviço só começa com a sua aprovação.' },
    ],
  },
  urgente: {
    path: '/desentupidora-urgente-curitiba',
    title: 'Desentupidora urgente em Curitiba — hoje | ADP Serviços',
    description: 'Precisa de desentupidora urgente hoje em Curitiba? Esgoto voltando, vaso ou pia entupidos: chame a ADP no WhatsApp (41) 98517-1966, informe o bairro e consulte a equipe disponível.',
    kicker: 'Desentupidora urgente · Atendimento hoje em Curitiba',
    h1: 'Desentupidora urgente em Curitiba: atendimento para hoje',
    intro: [
      'Esgoto retornando pelo ralo, vaso transbordando, pia da cozinha parada com a casa cheia: quando o problema é urgente, você não precisa de promessa bonita — precisa de uma equipe a caminho. A ADP Desentupidora, com base no CIC, na Rua Luiz Maltaca, 36, atende chamados urgentes em Curitiba e na Região Metropolitana, conforme a escala e a disponibilidade das equipes.',
      'Chame agora no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194, informe o bairro, o que está acontecendo e a urgência. A central verifica a equipe mais próxima, combina a previsão de chegada e o técnico informa o valor no local, antes de começar. Sem prazo fixo inventado e sem surpresa no pagamento.',
    ],
    image: 'https://img.supremasite.com.br/adp/blog-chegada-40-minutos-desentupidora-rapida-curitiba-16-97.jpg',
    imageAlt: 'Encanador atendendo vaso sanitário entupido com urgência em Curitiba',
    whatsappMessage: 'Olá! Preciso de uma desentupidora urgente hoje em Curitiba. Podem me atender?',
    sections: [
      {
        heading: 'O que conta como urgência de desentupidora',
        paragraphs: [
          'Retorno de esgoto dentro de casa, vaso sanitário entupido em imóvel com um único banheiro, caixa de gordura transbordando, pia de restaurante parada em horário de funcionamento e mau cheiro forte com água voltando pelos ralos são urgências reais: cada hora de espera aumenta o dano, o odor e o risco para a saúde.',
          'Já o ralo que escoa devagar, sem retorno, pode ser agendado com calma em horário comercial. Ao chamar, descreva os sintomas como eles são — a central ajuda a classificar a urgência e prioriza quem está com esgoto dentro de casa.',
        ],
      },
      {
        heading: 'O que fazer nos primeiros minutos',
        paragraphs: [
          'Pare de usar o ponto entupido: cada descarga ou torneira aberta empurra mais água para o retorno. Se houver vazamento junto, feche o registro geral. Afaste crianças e animais da água de esgoto e, se possível, deixe livre o acesso à caixa de inspeção ou à caixa de gordura.',
          'Não jogue soda cáustica nem outros químicos no encanamento: o risco de queimadura é real e o produto pode danificar a tubulação, dificultando o trabalho da máquina rotativa. Também evite forçar desentupidores e cabos caseiros em vasos e ralos — objetos empurrados para dentro da rede transformam um serviço simples em um mais complexo.',
        ],
      },
      {
        heading: 'Como o atendimento urgente funciona',
        paragraphs: [
          'Você chama, informa bairro e problema, e a central consulta a equipe disponível mais próxima da sua região — no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Centro, no Portão e nos demais bairros, além de São José dos Pinhais, Colombo, Pinhais, Araucária e outras cidades da Região Metropolitana.',
          'No local, o técnico avalia a tubulação, explica o método — máquina rotativa, hidrojateamento ou vídeo inspeção — e informa o orçamento antes de iniciar. Aprovado, o serviço é executado e o escoamento é testado na sua presença, com registro em ordem de serviço.',
        ],
      },
      {
        heading: 'Urgência hoje, sem cair em golpe',
        paragraphs: [
          'Na pressa, muita gente aceita qualquer valor. Proteja-se: exija o orçamento antes de começar, desconfie de preço fechado por telefone sem avaliação e de quem só fala o valor com o serviço feito. Empresa séria tem endereço, telefone fixo e registro do atendimento — a ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br.',
          'Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal. Urgência não precisa significar falta de transparência.',
        ],
      },
    ],
    faqs: [
      { q: 'Vocês atendem ainda hoje?', a: 'Chamados urgentes são atendidos conforme a escala e a disponibilidade das equipes em Curitiba e Região Metropolitana. Chame no WhatsApp (41) 98517-1966 informando bairro e problema para consultar a disponibilidade de hoje.' },
      { q: 'Quanto tempo leva para chegar?', a: 'A previsão de chegada é combinada no chamado, conforme a localização e a agenda da equipe. Não prometemos prazo fixo para toda a cidade — prometemos previsão combinada e valor informado antes de começar.' },
      { q: 'O valor da urgência é informado antes?', a: 'Sim. O técnico avalia no local e informa o orçamento antes de qualquer procedimento, inclusive em atendimento urgente. O serviço só começa com a sua aprovação.' },
      { q: 'Quais urgências vocês resolvem?', a: 'Retorno de esgoto, vaso, pia e ralo entupidos, caixa de gordura transbordando, limpeza de fossa, caça-vazamentos com geofone e hidrojateamento de redes.' },
      { q: 'Atendem restaurante e condomínio com urgência?', a: 'Sim. Atendemos residências, restaurantes, comércios, condomínios e indústrias, com ordem de serviço e nota fiscal para quem precisa comprovar o atendimento.' },
    ],
  },

  desentupidora24h: {
    path: '/desentupidora-24-horas-curitiba',
    title: 'Desentupidora 24 horas em Curitiba | ADP Serviços',
    description: 'Desentupidora 24 horas em Curitiba e Região Metropolitana: esgoto voltando, vaso, pia e ralo entupidos a qualquer hora. Chame a ADP no WhatsApp (41) 98517-1966 e consulte a equipe.',
    kicker: 'Desentupidora 24 horas · Curitiba e Região Metropolitana',
    h1: 'Desentupidora 24 horas em Curitiba: chame a qualquer hora',
    intro: [
      'Entupimento não marca hora: o esgoto volta de madrugada, o vaso entope no domingo, a caixa de gordura transborda no meio do almoço de família. Quem procura uma desentupidora 24 horas em Curitiba precisa de uma empresa que atenda o chamado a qualquer hora e organize a equipe conforme a urgência — é assim que a ADP Desentupidora trabalha, com base no CIC, na Rua Luiz Maltaca, 36.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194, informe o bairro e o que está acontecendo. A central consulta a escala e a disponibilidade das equipes, combina a previsão de chegada e o técnico informa o valor no local, antes de qualquer procedimento. Atendimento emergencial sem prazo fixo inventado e sem surpresa no pagamento.',
    ],
    image: 'https://img.supremasite.com.br/adp/blog-chegada-40-minutos-desentupidora-rapida-curitiba-16-92.jpg',
    imageAlt: 'Equipamento de hidrojateamento desentupindo tubulação em Curitiba',
    whatsappMessage: 'Olá! Preciso de uma desentupidora 24 horas em Curitiba. Podem me atender agora?',
    sections: [
      {
        heading: 'Quando chamar a desentupidora 24 horas',
        paragraphs: [
          'Retorno de esgoto dentro de casa, vaso sanitário entupido em imóvel com um único banheiro, pia de cozinha parada, caixa de gordura transbordando e mau cheiro forte com água voltando pelos ralos são casos para chamar na hora, seja dia, noite, fim de semana ou feriado. Cada hora de espera aumenta o dano, o odor e o risco para a saúde da família.',
          'Se o problema for apenas um ralo escoando devagar, sem retorno, o atendimento pode ser programado em horário comercial. Descreva os sintomas ao chamar: a central ajuda a classificar a urgência e prioriza quem está com esgoto dentro de casa.',
        ],
      },
      {
        heading: 'Como funciona o atendimento a qualquer hora',
        paragraphs: [
          'Você chama, informa bairro, problema e urgência, e a central verifica a equipe disponível mais próxima da sua região — no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão e nos demais bairros de Curitiba, além de São José dos Pinhais, Colombo, Pinhais, Araucária e outras cidades da Região Metropolitana.',
          'No local, o técnico avalia a tubulação, explica o método indicado — máquina rotativa com cabos de aço, hidrojateamento de alta pressão ou vídeo inspeção — e informa o orçamento antes de iniciar. Aprovado, o serviço é executado, o escoamento é testado na sua presença e o atendimento fica registrado em ordem de serviço.',
        ],
      },
      {
        heading: 'O que fazer enquanto a equipe não chega',
        paragraphs: [
          'Pare de usar o ponto entupido: cada descarga ou torneira aberta empurra mais água para o retorno. Se houver vazamento junto, feche o registro geral. Afaste crianças e animais da água de esgoto e deixe livre o acesso à caixa de inspeção ou à caixa de gordura, se souber onde ficam.',
          'Não jogue soda cáustica nem produtos químicos no encanamento: o risco de queimadura é real e o produto pode danificar a tubulação de PVC, dificultando o trabalho da máquina. Também evite forçar cabos caseiros em vasos e ralos — objetos empurrados para dentro da rede transformam um serviço simples em um mais complexo.',
        ],
      },
      {
        heading: 'Valor transparente, também de madrugada',
        paragraphs: [
          'O valor de um atendimento fora do horário comercial depende do problema encontrado, do equipamento necessário e do acesso à tubulação. Por isso a ADP avalia no local e informa o orçamento antes de começar, inclusive à noite e em fins de semana. Você só aprova se concordar — nada é feito sem a sua autorização.',
          'Desconfie de preço fechado por telefone sem avaliação e de quem só revela o valor com o serviço já feito. Empresa séria tem endereço e telefone fixo: a ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal.',
        ],
      },
    ],
    faqs: [
      { q: 'Vocês atendem desentupimento de madrugada e em feriado?', a: 'A ADP mantém suporte voltado a atendimentos emergenciais em Curitiba e Região Metropolitana, conforme a escala e a disponibilidade das equipes. Chame no WhatsApp (41) 98517-1966 informando bairro e urgência para consultar a disponibilidade do momento.' },
      { q: 'Quanto tempo a desentupidora leva para chegar?', a: 'A previsão de chegada é combinada no chamado, conforme a localização e a agenda da equipe. Não prometemos prazo fixo para toda a cidade — prometemos previsão combinada e valor informado antes de começar.' },
      { q: 'O preço do atendimento noturno é informado antes?', a: 'Sim. O técnico avalia no local e informa o orçamento antes de qualquer procedimento, também em atendimentos de madrugada, fim de semana e feriado. O serviço só começa com a sua aprovação.' },
      { q: 'Quais serviços a desentupidora 24 horas faz?', a: 'Desentupimento de esgoto, vasos, pias e ralos, limpeza de caixa de gordura e de fossa, hidrojateamento, caça-vazamentos com geofone, limpeza de caixa d’água e vídeo inspeção de tubulações.' },
      { q: 'Precisa quebrar piso ou parede para desentupir?', a: 'Na maioria dos casos, não. As máquinas rotativas entram por ralos, vasos e caixas de inspeção e contornam as curvas da tubulação. Se a avaliação indicar cano rompido ou deformado, a equipe explica a situação antes de qualquer abertura.' },
    ],
  },
  encanadorPerto: {
    path: '/encanador-perto-de-mim-curitiba',
    title: 'Encanador perto de mim em Curitiba | ADP Serviços',
    description: 'Procurando um encanador perto de você em Curitiba ou na Região Metropolitana? Encanadores da ADP atendem do CIC a todos os bairros, com avaliação no local e valor antes de começar.',
    kicker: 'Encanador perto de mim · Curitiba e Região Metropolitana',
    h1: 'Encanador perto de mim: atendimento em Curitiba e Região Metropolitana',
    intro: [
      'Vazamento pingando, torneira que não fecha, descarga vazando, ralo voltando: quando o problema aparece, a busca é por um encanador perto de mim, que chegue logo, explique o que encontrou e resolva sem enrolação. Os encanadores da ADP têm base no CIC, na Rua Luiz Maltaca, 36, e de lá atendem todos os bairros de Curitiba e as cidades da Região Metropolitana.',
      'Perto, para a gente, não é só distância no mapa: é você falar direto com a central pelo WhatsApp (41) 98517-1966, informar seu bairro e o problema, receber uma previsão de chegada combinada conforme a localização e a agenda, e saber o valor do serviço antes de qualquer procedimento começar.',
    ],
    image: 'https://img.supremasite.com.br/adp/blog-chegada-40-minutos-desentupidora-rapida-curitiba-16-94.jpg',
    imageAlt: 'Encanador conferindo tubulação e registros em condomínio de Curitiba',
    whatsappMessage: 'Olá! Procurei um encanador perto de mim e achei o site da ADP. Preciso de atendimento, pode me ajudar?',
    sections: [
      {
        heading: 'Como funciona o atendimento do encanador perto de você',
        paragraphs: [
          'Você chama no WhatsApp (41) 98517-1966 ou liga para (41) 3345-1194, conta o que está acontecendo — vazamento, entupimento, mau cheiro, caixa d’água, fossa cheia — e informa o bairro ou a cidade. Com essas informações, a central verifica a equipe mais próxima da sua região e combina a previsão de chegada.',
          'No local, o encanador avalia a tubulação, identifica a causa do problema e explica o método indicado: máquina rotativa, hidrojateamento, caça-vazamentos com geofone ou vídeo inspeção, conforme o caso. O orçamento é informado antes de iniciar, e o serviço só começa com a sua aprovação. Ao final, tudo é testado na sua presença.',
        ],
      },
      {
        heading: 'Encanadores nos bairros de Curitiba e na Região Metropolitana',
        paragraphs: [
          'Atendemos residências, comércios, restaurantes, condomínios e indústrias em toda a capital: no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba e em todos os demais bairros. Cada bairro tem uma página própria aqui no site, com orientações para a sua região — é só escolher abaixo.',
          'Na Região Metropolitana, atendemos São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura. Para localidades mais distantes, o atendimento pode ser programado conforme a rota do dia.',
        ],
      },
      {
        heading: 'Quanto custa um encanador perto de mim?',
        paragraphs: [
          'O valor depende do que a avaliação encontra: tipo de problema, extensão e diâmetro da tubulação, acesso ao ponto do serviço e equipamento necessário. Por isso, desconfie de preço fechado por telefone sem ninguém ver o problema — e também de quem só fala o valor depois de terminar.',
          'Na ADP, o técnico avalia no local e informa o orçamento claro antes de começar qualquer procedimento. Você aprova, a gente executa, testa com você e registra o atendimento em ordem de serviço. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal.',
        ],
      },
      {
        heading: 'Sinais de que você precisa de um encanador agora',
        paragraphs: [
          'Conta de água subindo sem explicação, umidade ou mofo na parede, som de água correndo com tudo fechado, ralo voltando, vaso borbulhando e mau cheiro persistente são sinais de vazamento ou obstrução na rede — e eles pioram com o tempo, não melhoram sozinhos. Vazamento escondido, além do desperdício, pode danificar estrutura, piso e móveis.',
          'Enquanto a equipe não chega, feche o registro se houver vazamento ativo, não use o ponto entupido e evite produtos químicos no encanamento: além de perigosos, eles podem danificar a tubulação e dificultar o trabalho. Se o problema for retorno de esgoto, evite contato com a água.',
        ],
      },
    ],
    faqs: [
      { q: 'Vocês atendem perto do meu bairro em Curitiba?', a: 'Sim. A base da ADP fica no CIC e as equipes atendem todos os bairros de Curitiba e as cidades da Região Metropolitana. Informe seu bairro no WhatsApp (41) 98517-1966 para receber a previsão de chegada conforme a localização e a agenda.' },
      { q: 'Quanto tempo demora para o encanador chegar?', a: 'A previsão de chegada é combinada quando você chama, conforme a distância e a agenda do dia — não prometemos um prazo fixo para toda a cidade. Informe endereço, acesso e urgência para a central consultar a equipe mais próxima.' },
      { q: 'Vocês encontram vazamento sem quebrar a parede?', a: 'Sim. O caça-vazamentos usa geofone eletrônico para localizar vazamentos não visíveis sem sair quebrando. A abertura, quando necessária, é pontual e só é feita depois que a equipe explica a situação e o orçamento.' },
      { q: 'O valor é informado antes do serviço?', a: 'Sim. O técnico avalia no local, explica o método indicado e informa o orçamento antes de iniciar. O serviço só começa com a sua aprovação, e ao final tudo é testado na sua presença.' },
      { q: 'Quais serviços os encanadores da ADP fazem?', a: 'Desentupimento de esgoto, pias, ralos e vasos, limpeza de fossa e de caixa d’água, caça-vazamentos com geofone, hidrojateamento e vídeo inspeção de tubulações.' },
    ],
  },

  encanadores: {
    path: '/encanadores-em-curitiba',
    title: 'Encanadores em Curitiba | ADP Serviços',
    description: 'Encanadores em Curitiba e Região Metropolitana: desentupimento, caça-vazamentos, hidrojateamento, fossa e caixa d’água. ADP no CIC, WhatsApp (41) 98517-1966, valor antes de começar.',
    kicker: 'Encanadores · Curitiba e Região Metropolitana',
    h1: 'Encanadores em Curitiba: equipe da ADP em todos os bairros',
    intro: [
      'Procurar encanadores em Curitiba é procurar quem resolva o problema inteiro, não só o sintoma: o vazamento escondido atrás da parede, o esgoto que volta toda semana, a caixa de gordura que transborda, a fossa cheia, a caixa d’água que precisa de limpeza. Os encanadores da ADP Desentupidora têm base no CIC, na Rua Luiz Maltaca, 36, e atendem residências, condomínios, comércios, restaurantes e indústrias em toda a capital e na Região Metropolitana.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194, informe o bairro e o que está acontecendo. A central combina a previsão de chegada conforme a localização e a agenda, o técnico avalia no local, explica o método indicado e informa o valor antes de qualquer procedimento. Você só aprova se concordar — sem preço fechado no escuro e sem surpresa no final.',
    ],
    image: 'https://img.supremasite.com.br/adp/adp-desentupidora-equipe-fazendinha.jpg',
    imageAlt: 'Encanador da ADP Desentupidora uniformizado em Curitiba',
    whatsappMessage: 'Olá! Procurei encanadores em Curitiba e achei o site da ADP. Preciso de atendimento, pode me ajudar?',
    sections: [
      {
        heading: 'O que os encanadores da ADP fazem',
        paragraphs: [
          'Desentupimento de esgoto, pias, ralos e vasos com máquina rotativa e cabos de aço; hidrojateamento de alta pressão para redes e galerias; caça-vazamentos com geofone eletrônico para localizar vazamentos não visíveis sem sair quebrando; limpeza de fossa e de caixa de gordura; limpeza e higienização de caixa d’água; e vídeo inspeção para diagnosticar a tubulação por dentro antes de qualquer obra.',
          'Na maioria dos casos o serviço é feito pelos acessos existentes — ralos, vasos e caixas de inspeção — sem quebrar piso ou parede. Quando a avaliação indica cano rompido, raiz na rede ou deformação, a equipe mostra o que encontrou e explica as opções antes de qualquer abertura.',
        ],
      },
      {
        heading: 'Encanadores nos bairros de Curitiba e na Região Metropolitana',
        paragraphs: [
          'Atendemos no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba, no Tatuquara, no Fazendinha, no Bairro Alto, no Capão Raso e em todos os demais bairros de Curitiba. Cada bairro tem página própria aqui no site — escolha a sua região abaixo.',
          'Na Região Metropolitana, os encanadores atendem São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura, com atendimento programado conforme a rota para localidades mais distantes.',
        ],
      },
      {
        heading: 'Como escolher encanadores de confiança em Curitiba',
        paragraphs: [
          'Empresa séria tem endereço, telefone fixo e registro do atendimento: a ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Desconfie de quem passa preço fechado por telefone sem ver o problema e de quem só revela o valor com o serviço já feito.',
          'Aqui, o técnico avalia no local, explica a causa, o método e o orçamento antes de iniciar. Aprovado, executa, testa o escoamento ou o reparo na sua presença e registra tudo em ordem de serviço. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal.',
        ],
      },
      {
        heading: 'Sinais de que é hora de chamar os encanadores',
        paragraphs: [
          'Ralo escoando cada vez mais devagar, vaso borbulhando, mau cheiro persistente, conta de água subindo sem explicação, umidade ou mofo na parede e som de água correndo com tudo fechado são sinais de obstrução ou vazamento na rede — e eles pioram com o tempo, não melhoram sozinhos.',
          'Enquanto a equipe não chega, feche o registro se houver vazamento ativo, pare de usar o ponto entupido e evite soda cáustica e produtos químicos no encanamento: além do risco de queimadura, eles podem danificar a tubulação de PVC e dificultar o trabalho da máquina.',
        ],
      },
    ],
    faqs: [
      { q: 'Vocês atendem encanadores em todos os bairros de Curitiba?', a: 'Sim. A base da ADP fica no CIC, na Rua Luiz Maltaca, 36, e as equipes atendem todos os bairros de Curitiba e as cidades da Região Metropolitana. Informe seu bairro no WhatsApp (41) 98517-1966 para receber a previsão de chegada.' },
      { q: 'Quanto custam os encanadores em Curitiba?', a: 'O valor depende do problema encontrado, do acesso à tubulação e do equipamento necessário. O técnico avalia no local e informa o orçamento antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação.' },
      { q: 'Precisa quebrar piso ou parede?', a: 'Na maioria dos casos, não. Máquina rotativa, hidrojateamento, geofone e vídeo inspeção trabalham pelos acessos existentes. Se houver cano rompido, a equipe explica a situação e o orçamento antes de qualquer abertura.' },
      { q: 'Vocês atendem condomínios e empresas?', a: 'Sim, residências, condomínios, comércios, restaurantes e indústrias, com ordem de serviço e nota fiscal para condomínios e empresas que solicitarem.' },
      { q: 'Atendem emergência fora do horário comercial?', a: 'A ADP mantém suporte voltado a atendimentos emergenciais conforme a escala e a disponibilidade das equipes. Chame no WhatsApp (41) 98517-1966 informando bairro e urgência para consultar a disponibilidade do momento.' },
    ],
  },
  cacaVazamentos: {
    path: '/caca-vazamentos-em-curitiba',
    title: 'Caça-vazamentos em Curitiba sem quebrar | ADP Serviços',
    description: 'Caça-vazamentos em Curitiba com geofone eletrônico: localize vazamento escondido sem sair quebrando parede ou piso. ADP no CIC, WhatsApp (41) 98517-1966, valor antes de começar.',
    kicker: 'Caça-vazamentos · Curitiba e Região Metropolitana',
    h1: 'Caça-vazamentos em Curitiba: encontre o vazamento sem quebrar tudo',
    intro: [
      'Conta de água subindo, parede úmida, mofo aparecendo, som de água correndo com tudo fechado: vazamento escondido não se resolve quebrando a casa inteira no chute. O caça-vazamentos da ADP usa geofone eletrônico para escutar a rede e localizar o ponto do vazamento em Curitiba e na Região Metropolitana, com abertura pontual só onde realmente precisa — quando precisa.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e descreva os sinais. A central combina a previsão de chegada conforme o bairro e a agenda; no local, o técnico faz a varredura, indica o ponto provável, explica o reparo necessário e informa o valor antes de qualquer procedimento.',
    ],
    image: 'https://img.supremasite.com.br/adp/blog-hidrojateamento-desentupimento-sem-quebrar-16-9.jpg',
    imageAlt: 'Técnico de caça-vazamentos com geofone eletrônico em parede de Curitiba',
    whatsappMessage: 'Olá! Preciso de caça-vazamentos em Curitiba, acho que tenho um vazamento escondido. Podem me ajudar?',
    sections: [
      {
        heading: 'Como funciona o caça-vazamentos com geofone',
        paragraphs: [
          'O geofone amplifica o ruído da água escapando pela tubulação pressurizada. O técnico percorre os trechos da rede — cavalete, ramais, paredes e piso — comparando a intensidade do som até isolar o ponto de maior ruído, que indica onde o vazamento está. Assim, a abertura, quando necessária, é pequena e no lugar certo.',
          'Antes da varredura, a equipe confere registros, válvulas de descarga, caixa d’água e pontos visíveis, porque parte dos “vazamentos escondidos” está em boias, registros e conexões acessíveis. Encontrada a causa, você recebe a explicação e o orçamento do reparo antes de aprovar qualquer quebra.',
        ],
      },
      {
        heading: 'Sinais de vazamento escondido',
        paragraphs: [
          'Hidrômetro girando com todos os pontos fechados, conta de água bem acima do consumo habitual, umidade ou bolhas na pintura, mofo em parede que não faz divisa com banheiro, piso estufando e barulho de água em horário de silêncio são os sinais mais comuns. Vazamento na rede de esgoto aparece de outro jeito: mau cheiro persistente e umidade junto a ralos e caixas de inspeção.',
          'Não espere o problema “secar sozinho”: vazamento contínuo desperdiça água, pode danificar estrutura, piso, móveis e ainda gerar infiltração no imóvel do vizinho. Quanto antes localizar, menor a abertura e menor o custo do reparo.',
        ],
      },
      {
        heading: 'Caça-vazamentos nos bairros e na Região Metropolitana',
        paragraphs: [
          'Atendemos casas, apartamentos, condomínios, comércios e indústrias no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba e em todos os demais bairros de Curitiba, além de São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré e Piraquara.',
          'Em condomínios, a varredura ajuda a separar o que é vazamento da unidade do que é da área comum, com registro em ordem de serviço para a administração. Informe ao chamar se o imóvel é casa, apartamento ou comércio e onde os sinais apareceram — isso agiliza a triagem.',
        ],
      },
      {
        heading: 'Valor do caça-vazamentos: transparente, antes de começar',
        paragraphs: [
          'O valor depende do tamanho da rede a varrer, do tipo de imóvel e do reparo necessário depois de localizado o ponto. Por isso a ADP avalia no local e informa o orçamento antes de iniciar — nada de preço fechado por telefone sem ver a rede, e nada de revelar o valor só depois de quebrar.',
          'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal.',
        ],
      },
    ],
    faqs: [
      { q: 'O caça-vazamentos encontra vazamento sem quebrar?', a: 'A localização é feita com geofone eletrônico, sem quebra. A abertura só acontece se o reparo exigir acesso ao cano — e nesse caso ela é pontual, no ponto localizado, depois que a equipe explica a situação e o orçamento.' },
      { q: 'Como saber se tenho vazamento escondido?', a: 'Feche todos os pontos de água e observe o hidrômetro: se ele continuar girando, há consumo sem uso. Conta subindo, umidade, mofo e som de água com tudo fechado também são sinais fortes.' },
      { q: 'Vocês consertam o vazamento depois de localizar?', a: 'Sim. Localizado o ponto, o técnico explica o reparo indicado e o orçamento; aprovado, a equipe executa e testa a rede na sua presença, com registro em ordem de serviço.' },
      { q: 'Atendem apartamento e condomínio?', a: 'Sim. A varredura com geofone ajuda a identificar se o vazamento é da unidade ou da área comum, e o atendimento fica registrado para a administração do condomínio.' },
      { q: 'Quanto custa o caça-vazamentos em Curitiba?', a: 'Depende do tamanho da rede, do tipo de imóvel e do reparo necessário. O valor é informado no local, antes de qualquer procedimento, e o serviço só começa com a sua aprovação.' },
    ],
  },
  caixaDagua: {
    path: '/limpeza-de-caixa-dagua-em-curitiba',
    title: 'Limpeza de caixa d’água em Curitiba | ADP Serviços',
    description: 'Limpeza e higienização de caixa d’água em Curitiba e Região Metropolitana para casas, condomínios e empresas. ADP no CIC, WhatsApp (41) 98517-1966, valor informado antes de começar.',
    kicker: 'Limpeza de caixa d’água · Curitiba e Região Metropolitana',
    h1: 'Limpeza de caixa d’água em Curitiba para casas e condomínios',
    intro: [
      'A água que sai da torneira passa pela caixa d’água antes de chegar ao copo, ao banho e à comida. Com o tempo, o reservatório acumula sedimentos, lodo e microrganismos — e tampa mal vedada ainda deixa entrar poeira, insetos e sujeira do telhado. A limpeza de caixa d’água da ADP higieniza reservatórios residenciais, comerciais e de condomínios em Curitiba e na Região Metropolitana, com base no CIC, na Rua Luiz Maltaca, 36.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194, informe o bairro, o tamanho aproximado da caixa e se é casa, apartamento, condomínio ou empresa. A central combina o agendamento conforme a rota e a agenda, e o valor é informado antes de qualquer procedimento começar.',
    ],
    image: 'https://img.supremasite.com.br/adp/blog-chegada-40-minutos-desentupidora-rapida-curitiba-16-93.jpg',
    imageAlt: 'Kit de limpeza e higienização de caixa d’água em Curitiba',
    whatsappMessage: 'Olá! Preciso de limpeza de caixa d’água em Curitiba. Podem me passar as informações?',
    sections: [
      {
        heading: 'Como funciona a limpeza da caixa d’água',
        paragraphs: [
          'O serviço começa pelo fechamento do registro e pelo esvaziamento controlado do reservatório. Depois, a equipe remove sedimentos e lodo do fundo, escova paredes e tampa, enxágua e faz a desinfecção do reservatório antes de liberar o reabastecimento. Ao final, a tampa é recolocada e vedada, e a equipe confere boia, extravasor e possíveis vazamentos visíveis.',
          'Se durante a limpeza forem encontrados trincas, tampa danificada, boia com defeito ou sinais de vazamento, a equipe mostra o problema e explica as opções antes de qualquer reparo adicional. Nada é feito sem a sua aprovação, e o atendimento fica registrado em ordem de serviço.',
        ],
      },
      {
        heading: 'Sinais de que a caixa d’água precisa de limpeza',
        paragraphs: [
          'Água com gosto, cheiro ou cor alterados, partículas saindo da torneira, coceira na pele após o banho, tampa quebrada ou deslocada e reservatório sem limpeza há muito tempo são sinais de alerta. Em condomínios e empresas, a higienização periódica também ajuda a manter a qualidade da água para todos os usuários e a comprovar a manutenção quando solicitado.',
          'Não tente limpar reservatório alto ou de difícil acesso por conta própria: subir em telhado, entrar em caixa d’água e manusear produto de desinfecção sem equipamento de proteção envolve risco de queda e de contaminação. Deixe o acesso livre, avise os moradores sobre a interrupção temporária e deixe o restante com a equipe.',
        ],
      },
      {
        heading: 'Limpeza de caixa d’água nos bairros e na Região Metropolitana',
        paragraphs: [
          'Atendemos casas, condomínios, comércios, restaurantes, clínicas e indústrias no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba e em todos os demais bairros de Curitiba, além de São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré e Piraquara.',
          'Para condomínios, o agendamento pode ser combinado com a administração para avisar os moradores e reduzir o transtorno da interrupção. Informe ao chamar a quantidade de reservatórios e a capacidade aproximada, se souber — isso agiliza a triagem e o orçamento.',
        ],
      },
      {
        heading: 'Valor da limpeza de caixa d’água: antes de começar',
        paragraphs: [
          'O valor depende da capacidade do reservatório, da quantidade de caixas, do acesso (telhado, laje, casa de máquinas) e das condições encontradas. Por isso a ADP informa o orçamento antes de iniciar, sem preço fechado no escuro e sem surpresa depois do serviço feito.',
          'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal.',
        ],
      },
    ],
    faqs: [
      { q: 'Vocês limpam caixa d’água de condomínio e empresa?', a: 'Sim. Atendemos casas, apartamentos, condomínios, comércios, restaurantes, clínicas e indústrias em Curitiba e Região Metropolitana, com agendamento combinado e registro em ordem de serviço.' },
      { q: 'Preciso esvaziar a caixa antes da equipe chegar?', a: 'Não precisa. A equipe fecha o registro e faz o esvaziamento controlado. Se puder, avise os moradores sobre a interrupção temporária e deixe o acesso ao reservatório livre.' },
      { q: 'A limpeza inclui desinfecção?', a: 'Sim: remoção de sedimentos, escovação, enxágue e desinfecção do reservatório, com recolocação e vedação da tampa ao final.' },
      { q: 'Quanto custa limpar a caixa d’água em Curitiba?', a: 'Depende da capacidade, da quantidade de reservatórios e do acesso. O valor é informado antes de qualquer procedimento, e o serviço só começa com a sua aprovação.' },
      { q: 'Vocês atendem fora de Curitiba?', a: 'Sim, atendemos a Região Metropolitana, incluindo São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré e Piraquara, conforme a rota e a agenda.' },
    ],
  },
  mauCheiro: {
    path: '/mau-cheiro-de-esgoto-em-curitiba',
    title: 'Mau cheiro de esgoto em Curitiba: causas e solução | ADP',
    description: 'Mau cheiro de esgoto voltando pelo ralo em Curitiba? Veja as causas mais comuns e chame a ADP no WhatsApp (41) 98517-1966: avaliação no local e valor antes de começar.',
    kicker: 'Mau cheiro de esgoto · Curitiba e Região Metropolitana',
    h1: 'Mau cheiro de esgoto em Curitiba: por que volta pelo ralo e como resolver',
    intro: [
      'Cheiro de esgoto no banheiro, na cozinha ou na área de serviço não é “normal da casa antiga”: é sinal de que algo na rede não está vedando, escoando ou ventilando como deveria. Sifão seco, caixa de gordura saturada, ralo sem fecho hídrico, obstrução parcial e vazamento escondido estão entre as causas mais comuns — e cada uma pede uma solução diferente.',
      'A ADP Desentupidora, com base no CIC, na Rua Luiz Maltaca, 36, avalia o problema no local em Curitiba e na Região Metropolitana, explica a causa encontrada e informa o valor antes de qualquer procedimento. Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 informando o bairro e onde o cheiro aparece.',
    ],
    image: 'https://img.supremasite.com.br/adp/blog-caca-vazamento-ultrassom-curitiba-16-9.jpg',
    imageAlt: 'Ralo de banheiro com mau cheiro de esgoto em Curitiba',
    whatsappMessage: 'Olá! Estou com mau cheiro de esgoto voltando pelo ralo em Curitiba. Podem me ajudar?',
    sections: [
      {
        heading: 'Causas mais comuns do mau cheiro de esgoto',
        paragraphs: [
          'O sifão e o fecho hídrico do ralo funcionam como uma barreira de água contra os gases da rede. Quando o banheiro fica muito tempo sem uso, essa água evapora e o cheiro sobe. Caixa de gordura cheia, restos acumulados na tubulação, obstrução parcial que retém matéria orgânica e vedação ressecada do vaso sanitário também produzem odor persistente.',
          'Quando o mau cheiro vem acompanhado de borbulhamento no vaso, escoamento lento ou retorno de água pelos ralos, a causa costuma estar mais adiante na rede: obstrução, caixa de inspeção saturada ou problema de ventilação. Nesses casos, perfume e produto químico só mascaram — a rede precisa ser avaliada.',
        ],
      },
      {
        heading: 'O que você pode verificar antes de chamar',
        paragraphs: [
          'Despeje água nos ralos pouco usados para refazer o fecho hídrico e observe se o cheiro diminui. Confira se a caixa de gordura está cheia, se há vazamento sob pias e se o vaso está firme no piso, sem balançar. Anote quando o cheiro piora — ao dar descarga, ao usar a máquina de lavar, em dias de chuva — porque esse padrão ajuda muito na triagem.',
          'Evite soda cáustica e produtos químicos fortes no encanamento: além do risco de queimadura, eles podem danificar a tubulação de PVC e dificultar o trabalho da máquina. Se houver retorno de esgoto, pare de usar o ponto, afaste crianças e animais da água e chame a equipe.',
        ],
      },
      {
        heading: 'Como a ADP resolve o mau cheiro na origem',
        paragraphs: [
          'No local, o técnico avalia ralos, sifões, caixa de gordura, caixas de inspeção e o escoamento da rede. Conforme a causa, a solução pode ser desentupimento com máquina rotativa, limpeza de caixa de gordura, hidrojateamento da rede, caça-vazamentos com geofone ou vídeo inspeção para enxergar a tubulação por dentro antes de qualquer obra.',
          'Na maioria dos casos o serviço é feito pelos acessos existentes, sem quebrar piso ou parede. Se a avaliação indicar cano rompido ou deformado, a equipe mostra o que encontrou, explica as opções e orça antes de qualquer abertura. Ao final, o escoamento é testado na sua presença.',
        ],
      },
      {
        heading: 'Atendimento nos bairros e valor transparente',
        paragraphs: [
          'Atendemos residências, condomínios, restaurantes e comércios no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba e em todos os demais bairros de Curitiba, além de São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré e Piraquara.',
          'O valor depende da causa encontrada e do equipamento necessário, por isso é informado no local, antes de começar. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal e registro em ordem de serviço.',
        ],
      },
    ],
    faqs: [
      { q: 'Por que o mau cheiro de esgoto volta pelo ralo?', a: 'As causas mais comuns são sifão ou fecho hídrico seco, caixa de gordura saturada, obstrução parcial na rede, vedação do vaso ressecada e vazamento escondido. A avaliação no local identifica qual é o seu caso.' },
      { q: 'Jogar água no ralo resolve o mau cheiro?', a: 'Se a causa for fecho hídrico seco em ralo pouco usado, sim, temporariamente. Se o cheiro voltar rápido ou vier com borbulhamento e escoamento lento, a causa está na rede e precisa de avaliação.' },
      { q: 'Produto químico resolve mau cheiro de esgoto?', a: 'Não resolve a causa e pode danificar a tubulação de PVC, além do risco de queimadura. O correto é identificar a origem do odor e tratar a rede.' },
      { q: 'Precisa quebrar piso ou parede para resolver?', a: 'Na maioria dos casos, não. Máquina rotativa, hidrojateamento, geofone e vídeo inspeção trabalham pelos acessos existentes. Abertura só é indicada se houver cano rompido, e sempre orçada antes.' },
      { q: 'Quanto custa resolver o mau cheiro de esgoto?', a: 'Depende da causa encontrada e do equipamento necessário. O técnico avalia no local e informa o orçamento antes de qualquer procedimento — o serviço só começa com a sua aprovação.' },
    ],
  },


  limpezaFossa: {
    path: '/limpeza-de-fossa-em-curitiba',
    title: 'Limpeza de fossa em Curitiba | ADP Serviços',
    description: 'Limpeza de fossa em Curitiba e Região Metropolitana com caminhão auto-vácuo: esgotamento de fossa séptica, caixa de gordura e sumidouro. ADP no CIC, WhatsApp (41) 98517-1966, valor antes de começar.',
    kicker: 'Limpeza de fossa · Curitiba e Região Metropolitana',
    h1: 'Limpeza de fossa em Curitiba: esgotamento completo com caminhão auto-vácuo',
    intro: [
      'Fossa cheia não avisa com antecedência: é o vaso que não desce, o ralo que borbulha, o mau cheiro no quintal e, no pior caso, o esgoto voltando para dentro de casa. A limpeza de fossa da ADP Desentupidora é feita com caminhão auto-vácuo, que suga todo o conteúdo da fossa séptica, da caixa de gordura e do sumidouro em Curitiba e na Região Metropolitana, sem espalhar sujeira pelo terreno.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194, informe o bairro e se a fossa é de casa, condomínio, comércio ou indústria. A central combina a previsão de chegada conforme a localização e a agenda; no local, a equipe avalia o acesso e o volume, explica o procedimento e informa o valor antes de começar qualquer serviço.',
    ],
    image: 'https://adpservicos.app.br/images/limpeza-de-fossa-em-curitiba-adp.jpg',
    imageAlt: 'Caminhão auto-vácuo da ADP fazendo limpeza de fossa em Curitiba',
    whatsappMessage: 'Olá! Preciso de limpeza de fossa em Curitiba. Podem me ajudar?',
    sections: [
      {
        heading: 'Como é feita a limpeza de fossa',
        paragraphs: [
          'O caminhão auto-vácuo estaciona no ponto mais próximo possível da fossa e a mangueira de sucção é inserida pela tampa de inspeção. Todo o lodo e o líquido acumulados são aspirados para o tanque do caminhão; em seguida, a equipe lava as paredes internas com jato de água e aspira novamente, para a fossa voltar a funcionar com a capacidade total.',
          'Quando o problema não é só a fossa cheia — tubulação obstruída entre a casa e a fossa, caixa de gordura transbordando ou rede entupida — a mesma visita resolve: desentupimento com máquina rotativa e hidrojateamento estão no mesmo caminhão de atendimento. A equipe mostra o que encontrou e só executa o que você aprovar.',
        ],
      },
      {
        heading: 'Sinais de que a fossa precisa de limpeza',
        paragraphs: [
          'Descarga fraca ou vaso que enche e desce devagar, ralos borbulhando, mau cheiro persistente no quintal, grama muito verde e úmida sobre a fossa, água empoçando perto da tampa e retorno de esgoto em dias de chuva são os sinais clássicos de fossa no limite. Esperar transbordar contamina o solo, atrai pragas e pode gerar multa e transtorno com a vizinhança.',
          'A frequência ideal depende do tamanho da fossa e do número de pessoas no imóvel: casas com fossa séptica costumam precisar de limpeza periódica preventiva, e comércios de alimentação, de limpeza de caixa de gordura com frequência maior. A equipe orienta o intervalo certo para o seu caso depois de ver a instalação — sem empurrar serviço desnecessário.',
        ],
      },
      {
        heading: 'Limpeza de fossa nos bairros e na Região Metropolitana',
        paragraphs: [
          'Atendemos casas, condomínios, restaurantes, comércios e indústrias no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba, no Tatuquara, no Fazendinha, no Bairro Alto, no Capão Raso e em todos os demais bairros de Curitiba — cada bairro tem página própria aqui no site.',
          'Na Região Metropolitana, a limpeza de fossa atende São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura, com atendimento programado conforme a rota para localidades mais distantes. Ao chamar, informe se o caminhão consegue chegar perto da fossa ou se a mangueira precisa atravessar o terreno.',
        ],
      },
      {
        heading: 'Valor da limpeza de fossa: transparente, antes de começar',
        paragraphs: [
          'O valor depende do volume da fossa, da distância entre o caminhão e a tampa, do acesso ao terreno e de serviços complementares, como desentupimento da rede. Por isso a ADP avalia no local e informa o orçamento antes de iniciar — nada de preço fechado por telefone sem ver a instalação, e nada de revelar o valor só com o serviço feito.',
          'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal e registro em ordem de serviço.',
        ],
      },
    ],
    faqs: [
      { q: 'Vocês fazem limpeza de fossa em todos os bairros de Curitiba?', a: 'Sim. A base da ADP fica no CIC, na Rua Luiz Maltaca, 36, e os caminhões atendem todos os bairros de Curitiba e as cidades da Região Metropolitana. Informe seu bairro no WhatsApp (41) 98517-1966 para receber a previsão de chegada.' },
      { q: 'Quanto custa a limpeza de fossa em Curitiba?', a: 'Depende do volume da fossa, do acesso do caminhão e da distância da mangueira. A equipe avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação.' },
      { q: 'A limpeza de fossa faz muita sujeira no quintal?', a: 'Não. A sucção é feita por mangueira fechada, direto da fossa para o tanque do caminhão, e a equipe lava o ponto de acesso ao final. O resíduo sai lacrado no caminhão, sem contato com o terreno.' },
      { q: 'Vocês limpam caixa de gordura também?', a: 'Sim, caixa de gordura de casas, restaurantes e condomínios, junto com a fossa ou em visita separada. Se a rede estiver entupida, o desentupimento e o hidrojateamento podem ser feitos na mesma visita.' },
      { q: 'De quanto em quanto tempo devo limpar a fossa?', a: 'Depende do tamanho da fossa e do uso do imóvel. Depois de ver a instalação, a equipe orienta o intervalo preventivo ideal para o seu caso, para você não esperar o transbordamento.' },
    ],
  },
  hidrojateamento: {
    path: '/hidrojateamento-em-curitiba',
    title: 'Hidrojateamento em Curitiba | ADP Serviços',
    description: 'Hidrojateamento em Curitiba e Região Metropolitana: jato de água em alta pressão que desobstrui e limpa redes de esgoto, galerias e tubulações sem quebrar. ADP no CIC, WhatsApp (41) 98517-1966.',
    kicker: 'Hidrojateamento · Curitiba e Região Metropolitana',
    h1: 'Hidrojateamento em Curitiba: alta pressão que limpa a rede sem quebrar',
    intro: [
      'Quando o entupimento volta toda semana, o problema não é só um tampão na tubulação: é gordura incrustada, areia, raiz e resíduo grudado na parede do cano, estreitando a passagem até fechar. O hidrojateamento da ADP Desentupidora usa jato de água em alta pressão para desobstruir e lavar a rede de esgoto por dentro em Curitiba e na Região Metropolitana, restaurando o diâmetro original do tubo sem quebrar piso nem parede.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e descreva o que está acontecendo: retorno de esgoto, ralo lento, caixa de inspeção cheia, galeria pluvial obstruída. A central combina a previsão de chegada conforme o bairro e a agenda; no local, o técnico avalia a rede, explica o método e informa o valor antes de qualquer procedimento.',
    ],
    image: 'https://adpservicos.app.br/images/hidrojateamento-em-curitiba-adp.jpg',
    imageAlt: 'Técnico da ADP fazendo hidrojateamento em caixa de inspeção em Curitiba',
    whatsappMessage: 'Olá! Preciso de hidrojateamento em Curitiba, minha rede de esgoto está entupindo direto. Podem me ajudar?',
    sections: [
      {
        heading: 'Como funciona o hidrojateamento',
        paragraphs: [
          'Uma mangueira com bico especial é inserida na tubulação por um acesso existente — caixa de inspeção, ralo ou vaso. Os jatos traseiros do bico empurram a mangueira rede adentro enquanto cortam e arrastam gordura, areia, papel e raízes para fora; o jato frontal rompe a obstrução. O resultado não é só desentupir: a parede interna do cano sai lavada, o que atrasa muito o próximo entupimento.',
          'É o método indicado para redes longas, tubulações de grande diâmetro, galerias de águas pluviais, redes de condomínios, restaurantes e indústrias — situações em que o cabo rotativo sozinho não alcança ou não limpa o suficiente. Quando a avaliação sugere cano rompido ou deformado, a vídeo inspeção mostra a rede por dentro antes de qualquer obra.',
        ],
      },
      {
        heading: 'Quando o hidrojateamento é a melhor escolha',
        paragraphs: [
          'Esgoto que volta com frequência mesmo depois de desentupir, vários pontos da casa escoando devagar ao mesmo tempo, caixa de gordura que enche rápido, mau cheiro que não sai, galeria do quintal transbordando em dia de chuva e rede de condomínio com retorno nos apartamentos do térreo são os casos clássicos.',
          'Restaurantes, lanchonetes e cozinhas industriais se beneficiam da limpeza preventiva programada da rede de gordura, evitando o fechamento emergencial em horário de movimento. A equipe avalia a rede e orienta a frequência conforme o uso — sem vender pacote desnecessário.',
        ],
      },
      {
        heading: 'Hidrojateamento nos bairros e na Região Metropolitana',
        paragraphs: [
          'Atendemos casas, condomínios, comércios, restaurantes e indústrias no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba, no Tatuquara, no Fazendinha, no Bairro Alto, no Capão Raso e em todos os demais bairros de Curitiba — cada bairro tem página própria aqui no site.',
          'Na Região Metropolitana, o hidrojateamento atende São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura, com atendimento programado conforme a rota para localidades mais distantes.',
        ],
      },
      {
        heading: 'Valor do hidrojateamento: transparente, antes de começar',
        paragraphs: [
          'O valor depende da extensão e do diâmetro da rede, do nível de incrustação e do acesso às caixas de inspeção. Por isso a ADP avalia no local e informa o orçamento antes de iniciar — nada de preço fechado por telefone sem ver a rede, e nada de revelar o valor só com o serviço feito.',
          'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal e registro em ordem de serviço.',
        ],
      },
    ],
    faqs: [
      { q: 'O hidrojateamento quebra piso ou parede?', a: 'Não. A mangueira entra pelos acessos existentes — caixas de inspeção, ralos e vasos — e limpa a tubulação por dentro com água em alta pressão. Só há abertura se a avaliação encontrar cano rompido, e isso é explicado e orçado antes.' },
      { q: 'Quanto custa o hidrojateamento em Curitiba?', a: 'Depende da extensão e do diâmetro da rede e do nível de incrustação. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação.' },
      { q: 'Qual a diferença entre desentupimento comum e hidrojateamento?', a: 'O desentupimento com máquina rotativa rompe a obstrução pontual. O hidrojateamento, além de desobstruir, lava a parede interna do cano, removendo gordura e resíduo incrustados — por isso o entupimento demora muito mais para voltar.' },
      { q: 'Vocês fazem hidrojateamento em condomínio e restaurante?', a: 'Sim, redes de condomínios, restaurantes, comércios e indústrias, inclusive limpeza preventiva programada da rede de gordura, com ordem de serviço e nota fiscal para quem solicitar.' },
      { q: 'O hidrojateamento resolve raiz na tubulação?', a: 'Na maioria dos casos, sim: o jato corta e arrasta as raízes que invadiram a rede. Se a vídeo inspeção mostrar o cano danificado, a equipe explica as opções de reparo antes de qualquer obra.' },
    ],
  },

  vasoEntupido: {
    path: '/vaso-sanitario-entupido-curitiba',
    title: 'Vaso sanitário entupido em Curitiba | ADP Serviços',
    description: 'Vaso sanitário entupido em Curitiba? A ADP desentope vaso e rede de esgoto sem quebrar, com máquina profissional. Base no CIC, WhatsApp (41) 98517-1966, valor antes de começar.',
    kicker: 'Vaso sanitário entupido · Curitiba e Região Metropolitana',
    h1: 'Vaso sanitário entupido em Curitiba: desentupimento sem quebrar',
    intro: [
      'Água subindo na bacia, descarga que não desce, borbulha no ralo do box e mau cheiro no banheiro: vaso sanitário entupido é emergência doméstica — principalmente em casa com um banheiro só, em apartamento e em comércio com banheiro de clientes. A ADP Desentupidora desentope vaso sanitário em Curitiba e na Região Metropolitana com máquina profissional de cabo flexível, que alcança a obstrução dentro da tubulação sem retirar a louça e sem quebrar piso ou parede na grande maioria dos casos.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194, informe o bairro e o que acontece quando dá descarga. A central combina a previsão de chegada conforme a localização e a agenda; no local, o técnico avalia se o entupimento é só do vaso ou da rede, explica o procedimento e informa o valor antes de começar qualquer serviço. Enquanto espera, feche o registro do banheiro e não insista na descarga, para a água não transbordar.',
    ],
    image: 'https://adpservicos.app.br/images/vaso-sanitario-entupido-curitiba-adp.jpg',
    imageAlt: 'Técnico da ADP desentupindo vaso sanitário com máquina profissional em Curitiba',
    whatsappMessage: 'Olá! Meu vaso sanitário está entupido em Curitiba. Podem me ajudar?',
    sections: [
      { heading: 'Por que o vaso entope — e por que o desentupidor de borracha nem sempre resolve', paragraphs: [
        'Papel higiênico em excesso, lenços umedecidos, absorventes, fraldas, objetos que caem na bacia e acúmulo de resíduo na curva do sifão são as causas mais comuns. Em imóveis mais antigos, a rede de esgoto estreitada por incrustação faz o vaso entupir de novo a cada poucos dias — sinal de que o problema não está só na louça, e sim na tubulação.',
        'O desentupidor de borracha e a água quente ajudam em entupimento leve e recente. Produto químico forte, ao contrário, pode danificar a louça e a tubulação e ainda queimar quem for abrir a rede depois. Quando a água volta, borbulha em outro ponto ou o entupimento se repete, a máquina desentupidora resolve pela raiz: o cabo rotativo percorre o sifão e a rede, rompe e arrasta a obstrução e o técnico testa várias descargas na sua frente antes de encerrar.',
      ]},
      { heading: 'Quando o problema é a rede de esgoto, não só o vaso', paragraphs: [
        'Se junto com o vaso entupido o ralo do banheiro também volta, a pia escoa devagar ou há mau cheiro na caixa de inspeção, a obstrução está na rede principal. Nesses casos a mesma visita pode incluir desentupimento da rede com máquina maior ou hidrojateamento, que lava a parede interna do cano com água em alta pressão e atrasa muito o próximo entupimento.',
        'Em apartamento, o retorno pelo vaso pode indicar entupimento da prumada do prédio: a equipe identifica se o problema é da unidade ou da coluna comum e orienta o síndico, com registro em ordem de serviço. Quando há suspeita de cano rompido ou deformado, a vídeo inspeção mostra a rede por dentro antes de qualquer obra — nada de quebrar no escuro.',
      ]},
      { heading: 'Vaso entupido nos bairros e na Região Metropolitana', paragraphs: [
        'Atendemos casas, apartamentos, condomínios e comércios no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba, no Tatuquara, no Fazendinha, no Bairro Alto, no Capão Raso e em todos os demais bairros de Curitiba — cada bairro tem página própria aqui no site.',
        'Na Região Metropolitana, o desentupimento de vaso sanitário atende São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura, com atendimento programado conforme a rota para localidades mais distantes.',
      ]},
      { heading: 'Valor do desentupimento de vaso: transparente, antes de começar', paragraphs: [
        'O valor depende de onde está a obstrução — só no vaso ou também na rede —, do acesso e de serviços complementares, como hidrojateamento. Por isso a ADP avalia no local e informa o orçamento antes de iniciar: nada de preço fechado por telefone sem ver o problema, e nada de revelar o valor só com o serviço feito.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal e registro em ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'Vocês desentopem vaso sanitário sem quebrar o banheiro?', a: 'Na grande maioria dos casos, sim: a máquina de cabo flexível entra pela própria bacia e alcança a obstrução no sifão e na rede, sem retirar a louça. Só há abertura se a avaliação encontrar cano rompido, e isso é explicado e orçado antes.' },
      { q: 'Quanto custa desentupir um vaso sanitário em Curitiba?', a: 'Depende de onde está a obstrução e se a rede também está comprometida. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação.' },
      { q: 'O vaso entope toda semana. O que pode ser?', a: 'Geralmente rede de esgoto incrustada ou parcialmente obstruída, e não só o vaso. Nesses casos, o desentupimento da rede ou o hidrojateamento lava a tubulação por dentro e resolve a repetição.' },
      { q: 'Posso jogar produto químico para desentupir o vaso?', a: 'Não é o recomendado: soda e ácidos podem danificar a louça e a tubulação e oferecem risco para quem abrir a rede depois. Feche o registro, não insista na descarga e chame a desentupidora.' },
      { q: 'Vocês atendem vaso entupido em apartamento e condomínio?', a: 'Sim. A equipe identifica se o entupimento é da unidade ou da prumada do prédio e registra em ordem de serviço para o síndico, com nota fiscal para quem solicitar.' },
    ],
  },
  piaEntupida: {
    path: '/pia-entupida-curitiba',
    title: 'Pia entupida em Curitiba | ADP Serviços',
    description: 'Pia de cozinha ou banheiro entupida em Curitiba? A ADP desentope pia, sifão e rede de gordura sem quebrar. Base no CIC, WhatsApp (41) 98517-1966, valor antes de começar.',
    kicker: 'Pia entupida · Curitiba e Região Metropolitana',
    h1: 'Pia entupida em Curitiba: desentupimento de pia, sifão e rede de gordura',
    intro: [
      'Pia que enche e desce devagar, água parada com gordura, mau cheiro subindo pelo ralo e vazamento no sifão quando força a descarga da cuba: pia entupida trava a cozinha e o banheiro e, em restaurante e lanchonete, trava o movimento. A ADP Desentupidora desentope pia de cozinha e de banheiro em Curitiba e na Região Metropolitana, do sifão à rede de gordura, com máquina profissional e sem quebrar armário, bancada ou parede.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e diga se é pia de cozinha, de banheiro ou de comércio, e em qual bairro. A central combina a previsão de chegada conforme a localização e a agenda; no local, o técnico avalia onde está a obstrução, explica o procedimento e informa o valor antes de começar qualquer serviço.',
    ],
    image: 'https://adpservicos.app.br/images/pia-entupida-curitiba-adp.jpg',
    imageAlt: 'Técnico da ADP desentupindo pia de cozinha e sifão em Curitiba',
    whatsappMessage: 'Olá! Minha pia está entupida em Curitiba. Podem me ajudar?',
    sections: [
      { heading: 'Gordura: a causa número um da pia de cozinha entupida', paragraphs: [
        'Óleo de fritura, resto de comida e sabão vão se depositando na parede do cano até fechar a passagem — primeiro a pia fica lenta, depois para de vez e começa a voltar água com mau cheiro. Limpar só o sifão resolve por poucos dias quando a incrustação já tomou a rede; o desentupimento profissional com cabo rotativo alcança a tubulação inteira e, nos casos de gordura pesada, o hidrojateamento lava o cano por dentro.',
        'Para atrasar o próximo entupimento: nunca despeje óleo na pia (guarde em garrafa e descarte em coleta), use ralinho para reter restos sólidos e evite água fervendo em tubulação de PVC, que pode deformar o cano. Produto químico forte também danifica sifão e vedação e pode vazar dentro do armário.',
      ]},
      { heading: 'Pia de banheiro, tanque e área de serviço', paragraphs: [
        'Na pia do banheiro, cabelo, pasta de dente e sabonete formam o tampão clássico no sifão e no ramal. No tanque e na área de serviço, fiapos de roupa e areia fazem o mesmo. A equipe desmonta e limpa o sifão quando é o caso, desentope o ramal com máquina, troca vedação ressecada se necessário e testa o escoamento com a cuba cheia antes de encerrar — sem deixar vazamento escondido dentro do armário.',
        'Se a pia entupida vem acompanhada de ralo borbulhando, vaso lento ou retorno na caixa de gordura, o problema já desceu para a rede principal ou para a caixa de gordura cheia. A mesma visita avalia e pode incluir limpeza de caixa de gordura e desentupimento da rede, tudo explicado e orçado antes.',
      ]},
      { heading: 'Pia entupida nos bairros e na Região Metropolitana', paragraphs: [
        'Atendemos casas, apartamentos, condomínios, restaurantes e comércios no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba, no Tatuquara, no Fazendinha, no Bairro Alto, no Capão Raso e em todos os demais bairros de Curitiba — cada bairro tem página própria aqui no site.',
        'Na Região Metropolitana, o desentupimento de pia atende São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura, com atendimento programado conforme a rota para localidades mais distantes.',
      ]},
      { heading: 'Valor do desentupimento de pia: transparente, antes de começar', paragraphs: [
        'O valor depende de onde está a obstrução — sifão, ramal ou rede de gordura — e de serviços complementares, como limpeza de caixa de gordura ou hidrojateamento. Por isso a ADP avalia no local e informa o orçamento antes de iniciar: nada de preço fechado por telefone sem ver o problema, e nada de revelar o valor só com o serviço feito.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; restaurantes, condomínios e empresas podem solicitar nota fiscal e registro em ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'Vocês desentopem pia de cozinha e de banheiro?', a: 'Sim, pia de cozinha, de banheiro, tanque e área de serviço, do sifão à rede de gordura, em casas, apartamentos, condomínios e comércios de Curitiba e Região Metropolitana.' },
      { q: 'Quanto custa desentupir uma pia em Curitiba?', a: 'Depende de onde está a obstrução e se a rede de gordura também está comprometida. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação.' },
      { q: 'Limpei o sifão e a pia entupiu de novo. Por quê?', a: 'Porque a gordura provavelmente já incrustou a rede além do sifão. O desentupimento com máquina — e, em gordura pesada, o hidrojateamento — limpa a tubulação inteira e resolve a repetição.' },
      { q: 'Posso jogar água fervendo ou soda na pia entupida?', a: 'Não é o recomendado: água fervendo deforma tubulação de PVC e soda danifica sifão e vedação, com risco de vazamento dentro do armário. O desentupimento profissional resolve sem danificar a instalação.' },
      { q: 'Vocês atendem restaurante com pia e caixa de gordura entupidas?', a: 'Sim, inclusive limpeza de caixa de gordura e hidrojateamento da rede, com ordem de serviço e nota fiscal para quem solicitar. Informe que é comércio ao chamar no WhatsApp (41) 98517-1966.' },
    ],
  },

  raloEntupido: {
    path: '/ralo-entupido-curitiba',
    title: 'Ralo entupido em Curitiba | ADP Serviços',
    description: 'Ralo entupido em Curitiba? A ADP desentope ralo de banheiro, box, quintal e área de serviço sem quebrar, com máquina profissional. Base no CIC, WhatsApp (41) 98517-1966, valor antes de começar.',
    kicker: 'Ralo entupido · Curitiba e Região Metropolitana',
    h1: 'Ralo entupido em Curitiba: desentupimento de ralo sem quebrar',
    intro: [
      'Água do box que não desce, ralo do banheiro borbulhando, água voltando pelo ralo do quintal em dia de chuva e mau cheiro subindo pela grelha: ralo entupido parece problema pequeno, mas quase sempre é o primeiro sinal de que a rede de esgoto está obstruindo. A ADP Desentupidora desentope ralo de banheiro, de box, de quintal, de sacada e de área de serviço em Curitiba e na Região Metropolitana com máquina profissional de cabo flexível, sem quebrar piso nem revestimento.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e diga qual ralo entupiu e em qual bairro. A central combina a previsão de chegada conforme a localização e a agenda; no local, o técnico avalia se o entupimento é só do ralo ou já desceu para a rede, explica o procedimento e informa o valor antes de começar qualquer serviço.',
    ],
    image: 'https://adpservicos.app.br/images/ralo-entupido-curitiba-adp.jpg',
    imageAlt: 'Técnico da ADP desentupindo ralo de banheiro com máquina profissional em Curitiba',
    whatsappMessage: 'Olá! Meu ralo está entupido em Curitiba. Podem me ajudar?',
    sections: [
      { heading: 'Por que o ralo entope: cabelo, sabão, areia e gordura', paragraphs: [
        'No ralo do box e do banheiro, cabelo, fio dental, sabão e pasta formam um tampão que cresce semana a semana. No ralo do quintal e da sacada, entram folha, terra, areia e até brinquedo de criança. Na área de serviço, fiapo de roupa e areia de obra fazem o mesmo estrago. Retirar a grelha e limpar a parte visível resolve só quando o tampão está na boca do ralo — quando ele já desceu para o sifão e o ramal, a água continua lenta e volta na primeira chuva ou no primeiro banho mais demorado.',
        'O desentupimento profissional usa a máquina de cabo rotativo, que percorre o ramal inteiro, rompe o tampão e arrasta o resíduo até a rede. O técnico testa com água corrente na sua frente e, se encontrar incrustação pesada ou retorno da rede principal, explica na hora se vale complementar com hidrojateamento — tudo orçado antes, sem surpresa.',
      ]},
      { heading: 'Ralo voltando água: quando o problema é a rede de esgoto', paragraphs: [
        'Se o ralo borbulha quando alguém dá descarga, se a água do box sobe quando a máquina de lavar escoa ou se mais de um ponto da casa está lento ao mesmo tempo, a obstrução está na rede principal, e não só no ralo. Nesses casos a mesma visita pode incluir o desentupimento da rede com máquina maior ou o hidrojateamento, que lava a parede interna do cano com água em alta pressão.',
        'Em apartamento, ralo voltando pode indicar prumada obstruída: a equipe identifica se o problema é da unidade ou da coluna comum do prédio e registra em ordem de serviço para o síndico. Suspeita de cano rompido ou deformado pede vídeo inspeção antes de qualquer quebra — nada de abrir piso no escuro.',
      ]},
      { heading: 'Ralo entupido nos bairros e na Região Metropolitana', paragraphs: [
        'Atendemos casas, apartamentos, condomínios e comércios no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba, no Tatuquara, no Fazendinha, no Bairro Alto, no Capão Raso e em todos os demais bairros de Curitiba — cada bairro tem página própria aqui no site.',
        'Na Região Metropolitana, o desentupimento de ralo atende São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura, com atendimento programado conforme a rota para localidades mais distantes.',
      ]},
      { heading: 'Valor do desentupimento de ralo: transparente, antes de começar', paragraphs: [
        'O valor depende de onde está a obstrução — só no ralo, no ramal ou já na rede — e de serviços complementares, como hidrojateamento. Por isso a ADP avalia no local e informa o orçamento antes de iniciar: nada de preço fechado por telefone sem ver o problema, e nada de revelar o valor só com o serviço feito.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal e registro em ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'Vocês desentopem ralo de box, banheiro e quintal?', a: 'Sim, ralo de box, de banheiro, de quintal, de sacada e de área de serviço, com máquina profissional de cabo flexível, em casas, apartamentos, condomínios e comércios de Curitiba e Região Metropolitana.' },
      { q: 'Quanto custa desentupir um ralo em Curitiba?', a: 'Depende de onde está a obstrução e se a rede também está comprometida. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação.' },
      { q: 'Limpei a grelha do ralo e continua entupido. Por quê?', a: 'Porque o tampão de cabelo, sabão ou areia provavelmente já desceu para o sifão e o ramal. O desentupimento com máquina percorre a tubulação inteira e resolve pela raiz.' },
      { q: 'O ralo volta água quando chove. É entupimento?', a: 'Pode ser obstrução na rede de águas pluviais ou na rede de esgoto do imóvel. A equipe avalia a caixa de inspeção e o ramal e, se necessário, faz vídeo inspeção antes de indicar a solução.' },
      { q: 'Posso jogar soda ou produto químico no ralo entupido?', a: 'Não é o recomendado: produtos fortes danificam a tubulação e a vedação e oferecem risco para quem abrir a rede depois. O desentupimento profissional resolve sem danificar a instalação.' },
    ],
  },
  desentupimentoEsgoto: {
    path: '/desentupimento-de-esgoto-em-curitiba',
    title: 'Desentupimento de esgoto em Curitiba | ADP Serviços',
    description: 'Desentupimento de esgoto em Curitiba com máquina profissional e hidrojateamento, sem quebrar. Rede, caixa de inspeção e ramal. Base no CIC, WhatsApp (41) 98517-1966, valor antes de começar.',
    kicker: 'Desentupimento de esgoto · Curitiba e Região Metropolitana',
    h1: 'Desentupimento de esgoto em Curitiba: rede desobstruída sem quebrar',
    intro: [
      'Esgoto voltando pelo ralo, vaso borbulhando, caixa de inspeção transbordando e mau cheiro na casa inteira são sinais de rede de esgoto obstruída — o entupimento mais urgente que existe, porque cada descarga nova empurra mais água suja para dentro do imóvel. A ADP Desentupidora faz desentupimento de esgoto em Curitiba e na Região Metropolitana com máquina profissional de grande porte e hidrojateamento, direto pela caixa de inspeção, sem quebrar piso, calçada ou parede na grande maioria dos casos.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194, informe o bairro e os sinais que percebeu. A central combina a previsão de chegada conforme a localização e a agenda; no local, o técnico localiza onde a rede travou, explica o procedimento e informa o valor antes de começar qualquer serviço. Enquanto espera, evite usar descargas e torneiras para não aumentar o retorno.',
    ],
    image: 'https://adpservicos.app.br/images/desentupimento-de-esgoto-curitiba-adp.jpg',
    imageAlt: 'Equipe da ADP fazendo desentupimento de esgoto com máquina profissional em Curitiba',
    whatsappMessage: 'Olá! Meu esgoto está entupido e voltando em Curitiba. Podem me ajudar?',
    sections: [
      { heading: 'O que obstrui a rede de esgoto: gordura, raiz, obra e incrustação', paragraphs: [
        'Gordura de cozinha que endurece na parede do cano, lenço umedecido e papel em excesso, resto de obra, areia, raiz de árvore que invade a junta e incrustação acumulada em redes antigas são as causas mais comuns do esgoto entupido. O sintoma clássico é a lentidão geral: primeiro um ponto escoa devagar, depois o ralo borbulha, até a caixa de inspeção transbordar no quintal ou na calçada.',
        'A máquina desentupidora de grande porte percorre a rede a partir da caixa de inspeção com cabos e ponteiras adequadas a cada obstrução, rompe o bloqueio e restabelece o fluxo. Quando a parede do cano está tomada por gordura e incrustação, o hidrojateamento completa o serviço: água em alta pressão lava o tubo por dentro e devolve o diâmetro original, atrasando muito o próximo entupimento.',
      ]},
      { heading: 'Quebrar ou não quebrar: diagnóstico antes de qualquer obra', paragraphs: [
        'Desentupir não é sinônimo de quebrar. A grande maioria das redes é desobstruída pela caixa de inspeção ou pelos pontos de acesso existentes. Quando a máquina encontra resistência anormal, cano deformado ou trecho que não libera, a vídeo inspeção entra com a câmera dentro da tubulação e mostra exatamente onde está o problema e o que ele é — raiz, ruptura, desnível ou objeto.',
        'Só com esse diagnóstico a equipe indica abertura pontual, se ela for realmente necessária, sempre explicada e orçada antes. Em condomínios e empresas, o diagnóstico e o serviço são registrados em ordem de serviço, com nota fiscal para quem solicitar.',
      ]},
      { heading: 'Desentupimento de esgoto nos bairros e na Região Metropolitana', paragraphs: [
        'Atendemos casas, apartamentos, condomínios, restaurantes e comércios no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba, no Tatuquara, no Fazendinha, no Bairro Alto, no Capão Raso e em todos os demais bairros de Curitiba — cada bairro tem página própria aqui no site.',
        'Na Região Metropolitana, o desentupimento de esgoto atende São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura, com atendimento programado conforme a rota para localidades mais distantes.',
      ]},
      { heading: 'Valor do desentupimento de esgoto: transparente, antes de começar', paragraphs: [
        'O valor depende do trecho obstruído, da extensão da rede, do acesso às caixas e de serviços complementares, como hidrojateamento ou vídeo inspeção. Por isso a ADP avalia no local e informa o orçamento antes de iniciar: nada de preço fechado por telefone sem ver o problema, e nada de revelar o valor só com o serviço feito.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios, restaurantes e empresas podem solicitar nota fiscal e registro em ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'Vocês fazem desentupimento de esgoto sem quebrar?', a: 'Na grande maioria dos casos, sim: o trabalho é feito pela caixa de inspeção e pelos pontos de acesso, com máquina profissional ou hidrojateamento. Abertura só é indicada com diagnóstico por vídeo inspeção e orçamento aprovado antes.' },
      { q: 'Quanto custa desentupir a rede de esgoto em Curitiba?', a: 'Depende do trecho obstruído, da extensão da rede e dos serviços complementares. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação.' },
      { q: 'Qual a diferença entre desentupir com máquina e hidrojateamento?', a: 'A máquina de cabo rompe e arrasta a obstrução pontual. O hidrojateamento lava a parede interna do cano com água em alta pressão, removendo gordura e incrustação de toda a extensão — indicado quando o entupimento se repete.' },
      { q: 'O esgoto está voltando pela caixa de inspeção. O que faço até a equipe chegar?', a: 'Evite descargas e o uso de torneiras e máquinas que despejam na rede, mantenha crianças e animais longe da caixa aberta e chame a ADP no WhatsApp (41) 98517-1966 informando o bairro.' },
      { q: 'Vocês atendem esgoto entupido em condomínio e empresa?', a: 'Sim, com ordem de serviço, registro do diagnóstico e nota fiscal para quem solicitar. Condomínios podem combinar atendimento programado de manutenção preventiva das caixas e da rede.' },
    ],
  },

  videoInspecao: {
    path: '/video-inspecao-em-curitiba',
    title: 'Vídeo inspeção em Curitiba | ADP Serviços',
    description: 'Vídeo inspeção de tubulação em Curitiba: câmera dentro do cano mostra entupimento, raiz, ruptura e desnível sem quebrar. Base no CIC, WhatsApp (41) 98517-1966, valor antes de começar.',
    kicker: 'Vídeo inspeção · Curitiba e Região Metropolitana',
    h1: 'Vídeo inspeção em Curitiba: câmera na tubulação, diagnóstico sem quebrar',
    intro: [
      'Entupimento que volta toda hora, esgoto que some e reaparece, suspeita de cano rompido, raiz dentro da rede ou desnível na tubulação: sem ver por dentro, qualquer solução é chute — e chute em rede de esgoto costuma virar quebra de piso no lugar errado. A ADP Desentupidora faz vídeo inspeção em Curitiba e na Região Metropolitana com câmera profissional que percorre a tubulação e mostra, na tela e na sua frente, exatamente onde está o problema e o que ele é.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo no imóvel. A central combina a previsão de chegada conforme a localização e a agenda; no local, o técnico introduz a câmera pela caixa de inspeção ou pelo ponto de acesso, percorre a rede metro a metro e apresenta o diagnóstico com a distância exata do ponto problemático antes de indicar qualquer serviço.',
    ],
    image: 'https://adpservicos.app.br/images/video-inspecao-em-curitiba-adp.jpg',
    imageAlt: 'Técnico da ADP fazendo vídeo inspeção de tubulação com câmera e monitor em Curitiba',
    whatsappMessage: 'Olá! Preciso de vídeo inspeção na tubulação em Curitiba. Podem me ajudar?',
    sections: [
      { heading: 'O que a vídeo inspeção encontra: raiz, ruptura, desnível e objeto', paragraphs: [
        'A câmera de vídeo inspeção tem iluminação própria e contador de distância: ela mostra a obstrução por gordura ou incrustação, a raiz de árvore que invadiu a junta, o trecho rompido, amassado ou desnivelado, o objeto que caiu na rede e até ligação clandestina ou ramal esquecido. Cada achado aparece na tela em tempo real, para você ver junto com o técnico — nada de diagnóstico no escuro.',
        'Esse retrato fiel da rede muda a decisão: muita tubulação dada como condenada precisa só de desentupimento com máquina ou hidrojateamento no trecho certo; e quando a quebra é mesmo necessária, ela é pontual, no metro exato do defeito, sem abrir o quintal ou o piso inteiro.',
      ]},
      { heading: 'Quando a vídeo inspeção vale a pena', paragraphs: [
        'Vale a pena quando o entupimento se repete sem explicação, quando a máquina encontra resistência anormal, antes de comprar ou reformar um imóvel, em condomínios com rede antiga e em comércios que não podem parar por causa de esgoto. Também é o passo certo antes de qualquer obra na rede: primeiro a câmera mostra, depois se decide — desentupir, hidrojatear, reparar o trecho ou, em último caso, trocar a tubulação afetada.',
        'Em condomínios e empresas, o diagnóstico é registrado em ordem de serviço para o síndico ou responsável acompanhar a decisão, com nota fiscal para quem solicitar.',
      ]},
      { heading: 'Vídeo inspeção nos bairros e na Região Metropolitana', paragraphs: [
        'Atendemos casas, apartamentos, condomínios e comércios no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba, no Tatuquara, no Fazendinha, no Bairro Alto, no Capão Raso e em todos os demais bairros de Curitiba — cada bairro tem página própria aqui no site.',
        'Na Região Metropolitana, a vídeo inspeção atende São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura, com atendimento programado conforme a rota para localidades mais distantes.',
      ]},
      { heading: 'Valor da vídeo inspeção: transparente, antes de começar', paragraphs: [
        'O valor depende da extensão da rede a inspecionar, dos pontos de acesso e de serviços combinados na mesma visita, como desentupimento ou hidrojateamento. Por isso a ADP avalia a situação, explica o procedimento e informa o orçamento antes de iniciar: o serviço só começa com a sua aprovação.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal e registro em ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A vídeo inspeção precisa quebrar piso ou parede?', a: 'Não: a câmera entra pela caixa de inspeção ou pelos pontos de acesso existentes e percorre a tubulação por dentro, mostrando o problema na tela sem nenhuma quebra.' },
      { q: 'Quanto custa uma vídeo inspeção em Curitiba?', a: 'Depende da extensão da rede e dos pontos de acesso. O técnico explica o procedimento e informa o valor antes de começar — o serviço só inicia com a sua aprovação.' },
      { q: 'A câmera mostra a distância exata do problema?', a: 'Sim: o equipamento tem contador de distância, e o técnico indica em qual metro da rede está a obstrução, a raiz ou a ruptura, para o reparo ser pontual.' },
      { q: 'Meu esgoto entope toda hora. A vídeo inspeção resolve?', a: 'Ela mostra a causa da repetição — gordura incrustada, raiz, desnível ou trecho rompido — e a partir do diagnóstico a equipe indica o serviço certo na mesma visita, sempre orçado antes.' },
      { q: 'Vocês fazem vídeo inspeção em condomínio e empresa?', a: 'Sim, com ordem de serviço e registro do diagnóstico para o síndico ou responsável, e nota fiscal para quem solicitar.' },
    ],
  },
  encanadorUrgente: {
    path: '/encanador-urgente-curitiba',
    title: 'Encanador urgente em Curitiba | ADP Serviços',
    description: 'Encanador urgente em Curitiba para vazamento, cano estourado e entupimento que não pode esperar. Base no CIC, WhatsApp (41) 98517-1966, valor antes de começar o serviço.',
    kicker: 'Encanador urgente · Curitiba e Região Metropolitana',
    h1: 'Encanador urgente em Curitiba: emergência hidráulica atendida hoje',
    intro: [
      'Cano estourado alagando a cozinha, vazamento que não para, vaso transbordando, esgoto voltando pelo ralo e registro que não fecha: emergência hidráulica não espera até amanhã, porque cada minuto de água correndo é prejuízo no piso, no móvel e na conta. A ADP atende encanador urgente em Curitiba e na Região Metropolitana para conter o vazamento, desentupir o ponto crítico e resolver a causa — não só o sintoma.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e diga o que está acontecendo e em qual bairro. A central prioriza as emergências na rota conforme a localização e a agenda e combina a previsão de chegada no chamado; enquanto espera, feche o registro geral do imóvel, se conseguir, para conter a água. No local, o técnico avalia, explica o procedimento e informa o valor antes de começar qualquer serviço.',
    ],
    image: 'https://adpservicos.app.br/images/encanador-urgente-curitiba-adp.jpg',
    imageAlt: 'Encanador urgente da ADP chegando com máquina desentupidora e ferramentas a uma casa em Curitiba',
    whatsappMessage: 'Olá! Preciso de um encanador urgente em Curitiba. Podem me ajudar?',
    sections: [
      { heading: 'Emergências que o encanador urgente resolve', paragraphs: [
        'Vazamento em cano, flexível ou registro; cano estourado; vaso sanitário transbordando ou com descarga vazando sem parar; pia, ralo ou esgoto voltando água; caixa de inspeção transbordando; e mau cheiro forte de esgoto dentro de casa. São situações em que esperar agrava o dano: a água infiltra, o esgoto contamina o ambiente e o problema pequeno vira obra.',
        'A equipe chega com máquina desentupidora, ferramentas de encanador e peças de reparo mais comuns. Quando a causa exige diagnóstico por dentro do cano, a vídeo inspeção mostra o ponto exato; quando é gordura e incrustação, o hidrojateamento resolve na mesma visita — tudo explicado e orçado antes de executar.',
      ]},
      { heading: 'O que fazer até o encanador urgente chegar', paragraphs: [
        'Feche o registro geral de água do imóvel — em casa, ele costuma ficar junto ao hidrômetro; em apartamento, no banheiro ou na área de serviço. Evite descargas e torneiras ligadas à rede com retorno, afaste móveis e eletrônicos da água e, em vazamento elétrico próximo, desligue o disjuntor do ambiente. Não aplique soda nem produto químico: além de não resolver a emergência, ele agride a tubulação e oferece risco a quem for abrir a rede.',
        'Se puder, fotografe o ponto do vazamento ou do retorno e envie no WhatsApp (41) 98517-1966: a foto ajuda a central a separar a ferramenta e a peça certas já na saída da base no CIC.',
      ]},
      { heading: 'Encanador urgente nos bairros e na Região Metropolitana', paragraphs: [
        'Atendemos casas, apartamentos, condomínios e comércios no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba, no Tatuquara, no Fazendinha, no Bairro Alto, no Capão Raso e em todos os demais bairros de Curitiba — cada bairro tem página própria aqui no site.',
        'Na Região Metropolitana, o atendimento urgente alcança São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura, com prioridade e rota combinadas no chamado conforme a distância.',
      ]},
      { heading: 'Valor do encanador urgente: transparente, antes de começar', paragraphs: [
        'O valor depende do problema encontrado — um flexível rompido é diferente de uma rede de esgoto obstruída. Por isso a ADP avalia no local e informa o orçamento antes de iniciar: nada de preço fechado por telefone sem ver a emergência, e nada de revelar o valor só com o serviço feito.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios, restaurantes e empresas podem solicitar nota fiscal e registro em ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'Vocês atendem encanador urgente hoje em Curitiba?', a: 'As emergências são priorizadas na rota conforme a localização e a agenda. Chame no WhatsApp (41) 98517-1966, informe o bairro e o que está acontecendo, e a central combina a previsão de chegada no chamado.' },
      { q: 'Quanto custa um encanador urgente em Curitiba?', a: 'Depende do problema encontrado na avaliação. O técnico informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação.' },
      { q: 'O que faço com um cano estourado até a equipe chegar?', a: 'Feche o registro geral do imóvel, afaste móveis e eletrônicos da água e desligue o disjuntor se houver tomada ou fiação molhada. Depois chame a ADP no WhatsApp (41) 98517-1966.' },
      { q: 'Encanador urgente também desentope esgoto e vaso?', a: 'Sim: a equipe atende vazamentos e reparos hidráulicos e também desentupimento urgente de vaso, pia, ralo e rede de esgoto, com máquina profissional e hidrojateamento quando necessário.' },
      { q: 'Vocês atendem emergência em condomínio e comércio?', a: 'Sim, inclusive restaurantes e empresas que não podem parar, com ordem de serviço e nota fiscal para quem solicitar. Informe que é comércio ao chamar no WhatsApp.' },
    ],
  },

  desentupidoraHoje: {
    path: '/desentupidora-hoje-curitiba',
    title: 'Desentupidora hoje em Curitiba | ADP Serviços',
    description: 'Desentupidora hoje em Curitiba para entupimento que não pode esperar: vaso, pia, ralo e esgoto. Base no CIC, WhatsApp (41) 98517-1966, valor informado antes de começar.',
    kicker: 'Desentupidora hoje · Curitiba e Região Metropolitana',
    h1: 'Desentupidora hoje em Curitiba: atendimento para o entupimento de agora',
    intro: [
      'Vaso transbordando, pia que não escoa, ralo voltando água e esgoto com mau cheiro são problemas que não combinam com "a gente vê amanhã": cada hora de espera aumenta o transtorno e o risco de dano no imóvel. A ADP Desentupidora organiza a rota do dia em Curitiba e na Região Metropolitana para atender hoje os entupimentos urgentes, conforme a localização e a agenda de chamados — sem prometer prazo fixo que não possa cumprir.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194, diga o que entupiu e em qual bairro. A central confirma a disponibilidade do dia, combina a previsão de chegada no chamado e, no local, o técnico avalia, explica o procedimento e informa o valor antes de começar qualquer serviço.',
    ],
    image: 'https://adpservicos.app.br/images/desentupidora-hoje-curitiba-adp.jpg',
    imageAlt: 'Técnico da ADP chegando hoje com máquina desentupidora a uma casa em Curitiba',
    whatsappMessage: 'Olá! Preciso de uma desentupidora hoje em Curitiba. Podem me ajudar?',
    sections: [
      { heading: 'O que a desentupidora resolve hoje: vaso, pia, ralo e esgoto', paragraphs: [
        'A rota de hoje atende desentupimento de vaso sanitário, pia de cozinha e banheiro, ralo de box, banheiro e quintal, caixa de inspeção e rede de esgoto, além de limpeza de caixa de gordura de casas e comércios. A equipe sai da base no CIC com máquina de cabo rotativo, ponteiras variadas e, quando o caso pede, hidrojateamento e vídeo inspeção na mesma visita.',
        'Se mais de um ponto da casa está lento ou voltando água ao mesmo tempo, avise já no chamado: isso indica obstrução na rede principal, e a central já separa o equipamento de grande porte para a sua visita.',
      ]},
      { heading: 'Como funciona o atendimento de hoje, sem prazo inventado', paragraphs: [
        'O atendimento do dia é organizado por rota: os chamados entram conforme o bairro e a urgência, e a central combina a previsão de chegada com você antes de a equipe sair — nada de prometer "30 minutos" sem conhecer a sua localização. Emergências com retorno de esgoto e vaso transbordando têm prioridade na fila.',
        'Enquanto a equipe não chega, evite descargas e torneiras ligadas à rede com retorno, afaste móveis e objetos da água e não aplique soda ou produto químico, que agride a tubulação e oferece risco a quem for abrir a rede.',
      ]},
      { heading: 'Desentupidora hoje nos bairros e na Região Metropolitana', paragraphs: [
        'Atendemos casas, apartamentos, condomínios e comércios no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba, no Tatuquara, no Fazendinha, no Bairro Alto, no Capão Raso e em todos os demais bairros de Curitiba — cada bairro tem página própria aqui no site.',
        'Na Região Metropolitana, o atendimento de hoje alcança São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura, com a previsão combinada no chamado conforme a distância e a rota do dia.',
      ]},
      { heading: 'Valor da desentupidora hoje: transparente, antes de começar', paragraphs: [
        'O valor depende do ponto entupido, de onde está a obstrução e de serviços complementares, como hidrojateamento ou vídeo inspeção. Por isso a ADP avalia no local e informa o orçamento antes de iniciar: nada de preço fechado por telefone sem ver o problema, e nada de revelar o valor só com o serviço feito.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal e registro em ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'Vocês atendem desentupimento hoje em Curitiba?', a: 'A rota do dia atende os chamados conforme o bairro e a urgência, com prioridade para retorno de esgoto e vaso transbordando. Chame no WhatsApp (41) 98517-1966 e a central confirma a disponibilidade e combina a previsão de chegada.' },
      { q: 'Quanto custa uma desentupidora hoje em Curitiba?', a: 'Depende do ponto entupido e de onde está a obstrução. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação.' },
      { q: 'Preciso de desentupidora agora à noite ou no fim de semana. Vocês atendem?', a: 'Emergências são tratadas conforme a escala e a disponibilidade do dia. Chame no WhatsApp (41) 98517-1966, informe o bairro e o que está acontecendo, e a central orienta o atendimento disponível.' },
      { q: 'O que faço até a desentupidora chegar?', a: 'Evite descargas e o uso de água na rede com retorno, afaste móveis e objetos da água e não jogue soda nem produto químico no encanamento.' },
      { q: 'Vocês atendem hoje em condomínio e comércio?', a: 'Sim, inclusive restaurantes e empresas que não podem parar, com ordem de serviço e nota fiscal para quem solicitar. Informe que é comércio ao chamar no WhatsApp.' },
    ],
  },
  limpezaCaixaGordura: {
    path: '/limpeza-de-caixa-de-gordura-curitiba',
    title: 'Limpeza de caixa de gordura em Curitiba | ADP Serviços',
    description: 'Limpeza de caixa de gordura em Curitiba para casas, restaurantes e condomínios: retirada da gordura, desentupimento do ramal e prevenção de retorno. WhatsApp (41) 98517-1966.',
    kicker: 'Limpeza de caixa de gordura · Curitiba e Região Metropolitana',
    h1: 'Limpeza de caixa de gordura em Curitiba: sem retorno, sem mau cheiro',
    intro: [
      'Pia da cozinha lenta, água voltando pelo ralo, mau cheiro perto da caixa e gordura transbordando no quintal são sinais clássicos de caixa de gordura cheia. Quando ela satura, a gordura escapa para a rede, endurece na parede do cano e vira entupimento de esgoto — bem mais caro e urgente. A ADP faz limpeza de caixa de gordura em Curitiba e na Região Metropolitana para casas, restaurantes, lanchonetes e condomínios, com retirada completa da gordura acumulada e teste do escoamento na sua frente.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e informe o tipo de imóvel e o bairro. A central combina o atendimento conforme a rota; no local, a equipe abre a caixa, retira a gordura e os resíduos, lava o interior, confere o ramal de saída e informa o valor antes de começar qualquer serviço complementar.',
    ],
    image: 'https://adpservicos.app.br/images/limpeza-de-caixa-de-gordura-curitiba-adp.jpg',
    imageAlt: 'Técnico da ADP fazendo limpeza de caixa de gordura de restaurante em Curitiba',
    whatsappMessage: 'Olá! Preciso de limpeza de caixa de gordura em Curitiba. Podem me ajudar?',
    sections: [
      { heading: 'Por que a caixa de gordura enche e o que acontece se não limpar', paragraphs: [
        'A caixa de gordura separa a gordura da água da pia da cozinha antes de ela seguir para a rede de esgoto. Com o uso, a camada de gordura cresce até tomar a caixa inteira: a água passa a escoar devagar, o mau cheiro sobe pelo ralo e, no limite, a caixa transborda e a gordura invade a tubulação, onde endurece e provoca entupimento recorrente.',
        'Em restaurantes, lanchonetes e condomínios, a limpeza periódica também é exigência sanitária e evita autuação e interdição da cozinha. A frequência ideal depende do volume de uso: comércio de alimentação costuma precisar de limpeza bem mais frequente que uma residência.',
      ]},
      { heading: 'Como é feita a limpeza: retirada, lavagem e teste do ramal', paragraphs: [
        'A equipe abre a caixa, retira toda a gordura e os resíduos sólidos, lava as paredes e o fundo, confere as tubulações de entrada e saída e testa o escoamento com água corrente na sua frente. Se o ramal de saída já estiver obstruído por gordura endurecida, o desentupimento com máquina ou o hidrojateamento pode ser feito na mesma visita — sempre explicado e orçado antes.',
        'Os resíduos retirados são acondicionados para descarte adequado, e o serviço pode ser registrado em ordem de serviço, com nota fiscal para condomínios e empresas que solicitarem.',
      ]},
      { heading: 'Limpeza de caixa de gordura nos bairros e na Região Metropolitana', paragraphs: [
        'Atendemos casas, restaurantes, condomínios e comércios no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba, no Tatuquara, no Fazendinha, no Bairro Alto, no Capão Raso e em todos os demais bairros de Curitiba — cada bairro tem página própria aqui no site.',
        'Na Região Metropolitana, a limpeza de caixa de gordura atende São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura, com atendimento programado conforme a rota.',
      ]},
      { heading: 'Valor da limpeza de caixa de gordura: transparente, antes de começar', paragraphs: [
        'O valor depende do tamanho da caixa, do volume de gordura acumulada e de serviços complementares, como desentupimento do ramal ou hidrojateamento. Por isso a ADP avalia no local e informa o orçamento antes de iniciar qualquer procedimento adicional.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; restaurantes e condomínios podem combinar limpeza programada recorrente.',
      ]},
    ],
    faqs: [
      { q: 'De quanto em quanto tempo devo limpar a caixa de gordura?', a: 'Depende do uso: residências costumam limpar uma ou duas vezes ao ano; restaurantes e lanchonetes, com muito mais frequência, conforme o volume e a exigência sanitária. Pia lenta e mau cheiro são sinais de que já passou da hora.' },
      { q: 'Quanto custa limpar a caixa de gordura em Curitiba?', a: 'Depende do tamanho da caixa, do volume acumulado e de serviços complementares. A equipe avalia no local e informa o valor antes de começar qualquer procedimento adicional.' },
      { q: 'Caixa de gordura cheia pode entupir o esgoto da casa?', a: 'Sim: saturada, ela deixa a gordura escapar para a rede, onde endurece na parede do cano e provoca entupimento recorrente de pia e de esgoto.' },
      { q: 'Vocês limpam caixa de gordura de restaurante e condomínio?', a: 'Sim, com ordem de serviço, nota fiscal para quem solicitar e possibilidade de limpeza programada recorrente para comércios de alimentação e condomínios.' },
      { q: 'A limpeza resolve a pia da cozinha lenta?', a: 'Quando a lentidão vem da caixa saturada ou do ramal com gordura, sim. A equipe testa o escoamento ao final e, se houver obstrução no ramal, indica o desentupimento na mesma visita, orçado antes.' },
    ],
  },

  vazamentoAgua: {
    path: '/vazamento-de-agua-em-curitiba',
    title: 'Vazamento de água em Curitiba | ADP Serviços',
    description: 'Vazamento de água em Curitiba: conta alta, mancha de umidade e hidrômetro girando. Detecção com geofone sem quebrar tudo e reparo pelo encanador. WhatsApp (41) 98517-1966.',
    kicker: 'Vazamento de água · Curitiba e Região Metropolitana',
    h1: 'Vazamento de água em Curitiba: ache o ponto certo antes que a conta e o estrago cresçam',
    intro: [
      'Conta de água que subiu sem explicação, hidrômetro girando com todas as torneiras fechadas, mancha de umidade que cresce na parede, piso estufando ou barulho de água correndo dentro da parede: são os sinais clássicos de vazamento oculto. Cada dia de vazamento é água paga e desperdiçada — e umidade infiltrando na alvenaria, no contrapiso e no apartamento de baixo. A ADP localiza vazamento de água em Curitiba e na Região Metropolitana com geofone e testes de pressão, indicando o ponto exato antes de qualquer quebra.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que você percebeu: conta alta, mancha, barulho ou hidrômetro girando. A central combina a visita conforme a rota; no local, o técnico testa a rede, localiza o vazamento, explica o reparo e informa o valor antes de começar.',
    ],
    image: 'https://adpservicos.app.br/images/vazamento-de-agua-curitiba-adp.jpg',
    imageAlt: 'Encanador da ADP localizando vazamento de água sob a pia da cozinha com detector eletrônico em Curitiba',
    whatsappMessage: 'Olá! Estou com vazamento de água em Curitiba e preciso localizar. Podem me ajudar?',
    sections: [
      { heading: 'Sinais de vazamento oculto: conta alta, umidade e hidrômetro girando', paragraphs: [
        'O teste mais simples é o do hidrômetro: feche todas as torneiras, desligue a máquina de lavar e não use descarga por uma hora; se o marcador continuar se movendo, há vazamento em algum ponto da rede. Outros sinais: conta que dobrou sem mudança de consumo, mancha amarelada ou bolor na parede, tinta descascando, piso de madeira ou laminado estufando, rejunte escurecendo e cheiro de mofo em um cômodo só.',
        'Vazamentos aparecem também na caixa acoplada (a água escorre em fio contínuo dentro do vaso), no registro, no flexível da torneira e na tubulação do quintal e da calçada. Quanto antes localizar, menor a quebra e menor o desperdício — um vazamento pequeno e contínuo pode jogar fora milhares de litros por mês.',
      ]},
      { heading: 'Como localizamos o vazamento sem quebrar a casa inteira', paragraphs: [
        'A detecção combina geofone (que amplifica o som da água escapando pelo cano), teste de pressão por trechos e inspeção visual dos pontos de consumo. Isolando a rede por partes — rua para dentro, ramal da cozinha, ramal dos banheiros — o técnico estreita a área até apontar o ponto do vazamento com precisão, para abrir só onde precisa.',
        'Localizado o ponto, o reparo é feito no mesmo atendimento quando o acesso permite: troca do trecho, da conexão ou do registro danificado, com teste de estanqueidade ao final. O que será aberto e reparado é explicado antes, e o valor é informado antes de começar.',
      ]},
      { heading: 'Vazamento em apartamento e condomínio: quem paga e como resolver', paragraphs: [
        'Em apartamento, o vazamento pode estar no seu ramal ou na coluna do prédio — e a umidade costuma aparecer no teto do vizinho de baixo. A detecção aponta de onde a água vem, o que define a responsabilidade pelo reparo e evita briga entre vizinhos e síndico. A ADP atende moradores, síndicos e administradoras com relatório do ponto localizado quando solicitado.',
        'Se a conta veio muito alta por causa do vazamento, guarde a fatura e o registro do reparo: com o problema resolvido e documentado, o morador pode pedir revisão da conta à concessionária conforme as regras dela — a equipe orienta sobre a documentação do serviço executado.',
      ]},
      { heading: 'Vazamento de água nos bairros e na Região Metropolitana', paragraphs: [
        'Atendemos casas, apartamentos, condomínios e comércios no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba, no Tatuquara, no Fazendinha, no Bairro Alto, no Capão Raso e em todos os demais bairros de Curitiba — cada bairro tem página própria aqui no site.',
        'Na Região Metropolitana, a detecção e o reparo de vazamentos atendem São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura, com atendimento programado conforme a rota.',
      ]},
      { heading: 'Valor da localização e do reparo: transparente, antes de começar', paragraphs: [
        'O valor depende da extensão da rede a testar, do ponto do vazamento e do reparo necessário. Por isso a ADP avalia no local e informa o orçamento antes de iniciar qualquer procedimento — nada de quebrar primeiro e revelar o preço depois.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal e registro em ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'Como saber se tenho um vazamento oculto em casa?', a: 'Feche tudo que usa água por uma hora e observe o hidrômetro: se ele continuar girando, há vazamento. Conta alta sem explicação, manchas de umidade e barulho de água na parede são outros sinais.' },
      { q: 'Precisa quebrar a parede para achar o vazamento?', a: 'A detecção com geofone e testes de pressão por trechos aponta o ponto do vazamento antes de abrir — a quebra fica restrita ao local do reparo, sem sair quebrando a casa à procura.' },
      { q: 'Quanto custa localizar um vazamento de água em Curitiba?', a: 'Depende da extensão da rede e do reparo necessário. O técnico avalia no local e informa o valor antes de começar qualquer procedimento.' },
      { q: 'Vazamento no meu apartamento molhou o vizinho de baixo. E agora?', a: 'A detecção identifica se a água vem do seu ramal ou da coluna do prédio, definindo a responsabilidade. Atendemos moradores e síndicos e registramos o ponto localizado quando solicitado.' },
      { q: 'Vocês localizam vazamento em condomínio e comércio?', a: 'Sim, inclusive redes de grande extensão, com ordem de serviço e nota fiscal para quem solicitar. Informe o tipo de imóvel ao chamar no WhatsApp (41) 98517-1966.' },
    ],
  },
  desentupidoraCondominio: {
    path: '/desentupidora-em-condominio-curitiba',
    title: 'Desentupidora em condomínio em Curitiba | ADP Serviços',
    description: 'Desentupidora em condomínio em Curitiba: rede coletiva, colunas, caixas de inspeção e de gordura, hidrojateamento e manutenção preventiva para síndicos. WhatsApp (41) 98517-1966.',
    kicker: 'Desentupidora em condomínio · Curitiba e Região Metropolitana',
    h1: 'Desentupidora em condomínio em Curitiba: rede coletiva sem retorno de esgoto',
    intro: [
      'Quando o esgoto volta no térreo, a caixa de inspeção transborda no estacionamento ou vários apartamentos reclamam ao mesmo tempo, o problema está na rede coletiva do condomínio — e condomínio parado por esgoto é emergência de verdade. A ADP atende condomínios residenciais e comerciais em Curitiba e na Região Metropolitana com desentupimento de colunas, ramais coletivos, caixas de inspeção e de gordura, hidrojateamento de rede e limpeza de fossa, com ordem de serviço e nota fiscal para a administração.',
      'Síndico, zelador ou administradora: chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194, informe o condomínio e o que está acontecendo. A central prioriza retorno de esgoto em área comum e combina o atendimento; no local, a equipe identifica se a obstrução está na unidade, na coluna ou na rede externa e informa o valor antes de começar.',
    ],
    image: 'https://adpservicos.app.br/images/desentupidora-condominio-curitiba-adp.jpg',
    imageAlt: 'Técnico da ADP fazendo hidrojateamento na caixa de inspeção coletiva de condomínio em Curitiba',
    whatsappMessage: 'Olá! Preciso de desentupidora para um condomínio em Curitiba. Podem me ajudar?',
    sections: [
      { heading: 'Entupimento é da unidade, da coluna ou da rede do condomínio?', paragraphs: [
        'Se só um apartamento está lento, a obstrução costuma estar no ramal da unidade. Se os apartamentos de um mesmo prumo reclamam juntos — principalmente os andares baixos — o problema está na coluna. Se volta esgoto no térreo, no subsolo ou nas caixas externas, a obstrução está na rede coletiva, caixa de inspeção cheia ou saída para a rua comprometida.',
        'Essa leitura define quem paga e como resolver: a ADP diagnostica no local, com vídeo inspeção quando é preciso enxergar dentro da coluna ou da rede, e registra no relatório o ponto da obstrução para a administração decidir com clareza.',
      ]},
      { heading: 'Serviços para condomínios: do emergencial ao preventivo', paragraphs: [
        'No emergencial: desentupimento de colunas e ramais, esvaziamento e limpeza de caixas de inspeção e de gordura, hidrojateamento da rede externa e atendimento a retorno de esgoto em áreas comuns. No programado: limpeza periódica de caixas de gordura e de inspeção, hidrojateamento preventivo da rede e limpeza de fossa onde houver, em agenda combinada com o síndico para não surpreender os moradores.',
        'A manutenção preventiva custa menos que a emergência: caixa de gordura de cozinha coletiva e rede com gordura acumulada são as causas mais comuns de retorno — e as mais evitáveis com limpeza periódica registrada.',
      ]},
      { heading: 'Atendimento pensado para síndico e administradora', paragraphs: [
        'A equipe trabalha com a área isolada e sinalizada, comunica o zelador sobre interrupções de água quando necessárias e recolhe os resíduos para descarte adequado. Ao final, o condomínio recebe a descrição do serviço executado, com ordem de serviço e nota fiscal para a prestação de contas.',
        'Para condomínios com chamados frequentes, a ADP pode combinar contrato de manutenção programada com visitas periódicas de limpeza e inspeção — o síndico deixa de apagar incêndio e passa a prevenir o entupimento.',
      ]},
      { heading: 'Desentupidora em condomínios nos bairros e na Região Metropolitana', paragraphs: [
        'Atendemos condomínios verticais e horizontais no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba, no Tatuquara, no Fazendinha, no Bairro Alto, no Capão Raso e em todos os demais bairros de Curitiba — cada bairro tem página própria aqui no site.',
        'Na Região Metropolitana, o atendimento a condomínios alcança São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura, emergencial conforme a rota e preventivo programado.',
      ]},
      { heading: 'Valor para condomínio: orçamento antes, sem surpresa na prestação de contas', paragraphs: [
        'O valor depende do ponto obstruído, da extensão da rede e dos serviços combinados, como hidrojateamento, vídeo inspeção ou limpeza de caixas. A ADP avalia no local e apresenta o orçamento antes de iniciar — o síndico aprova sabendo exatamente o que será feito.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro, com nota fiscal e ordem de serviço para condomínios e administradoras.',
      ]},
    ],
    faqs: [
      { q: 'O esgoto está voltando nos apartamentos do térreo. É problema do condomínio?', a: 'Geralmente sim: retorno simultâneo nos andares baixos indica obstrução na coluna ou na rede coletiva. A ADP diagnostica o ponto no local e registra no relatório para a administração.' },
      { q: 'Vocês emitem nota fiscal e ordem de serviço para o condomínio?', a: 'Sim. Todo atendimento a condomínio pode ser registrado em ordem de serviço, com nota fiscal para a prestação de contas do síndico e da administradora.' },
      { q: 'Fazem manutenção preventiva em condomínio?', a: 'Sim: limpeza periódica de caixas de gordura e de inspeção, hidrojateamento preventivo da rede e agenda programada combinada com o síndico, para evitar emergências de retorno de esgoto.' },
      { q: 'Quanto custa desentupir a rede de um condomínio em Curitiba?', a: 'Depende do ponto obstruído, da extensão da rede e dos serviços necessários. A equipe avalia no local e apresenta o orçamento antes de começar — o serviço só inicia com a aprovação.' },
      { q: 'Atendem emergência de esgoto em área comum?', a: 'Retorno de esgoto em área comum tem prioridade na rota. Chame no WhatsApp (41) 98517-1966, informe o condomínio e o bairro, e a central combina o atendimento conforme a disponibilidade.' },
    ],
  },

  desentupidoraCic: {
    path: '/desentupidora-no-cic-curitiba',
    title: 'Desentupidora no CIC em Curitiba | ADP Serviços',
    description: 'Desentupidora no CIC, em Curitiba: a base da ADP fica na Rua Luiz Maltaca, 36, no próprio bairro. Esgoto, caixa de gordura, casas, comércios e galpões. WhatsApp (41) 98517-1966.',
    kicker: 'Desentupidora no CIC · Curitiba',
    h1: 'Desentupidora no CIC: atendimento a partir da nossa base, na Rua Luiz Maltaca, 36',
    intro: [
      'A ADP não atende o CIC de passagem: a nossa base fica no próprio bairro, na Rua Luiz Maltaca, 36. É daqui que as equipes saem todos os dias para desentupir esgoto, limpar caixa de gordura, fazer hidrojateamento e caça-vazamentos nas casas dos conjuntos habitacionais, nos comércios da Av. das Indústrias e da Rua Pedro Gusso e nos galpões industriais do CIC, em Curitiba. Quem mora ou trabalha no CIC chama quem está no bairro — e pode passar na base ou conferir o endereço aqui no site.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo: esgoto voltando, ralo lento, caixa de gordura cheia ou rede do galpão parada. A central combina o atendimento conforme a rota do dia; no local, o técnico identifica o ponto do entupimento, explica o serviço e informa o valor antes de começar.',
    ],
    image: 'https://adpservicos.app.br/images/desentupidora-no-cic-curitiba-adp.jpg',
    imageAlt: 'Técnico da ADP desentupindo caixa de esgoto com máquina rotativa em rua do CIC, em Curitiba, com a viatura ao lado',
    whatsappMessage: 'Olá! Preciso de uma desentupidora aqui no CIC, em Curitiba. Podem me ajudar?',
    sections: [
      { heading: 'Desentupimento nos conjuntos habitacionais do CIC', paragraphs: [
        'O CIC reúne alguns dos maiores conjuntos habitacionais de Curitiba, com casas e sobrados de redes de esgoto já bem rodadas. Os entupimentos mais comuns no bairro são o esgoto da rua interna voltando pelo ralo do banheiro, a caixa de gordura da cozinha saturada e o ramal do quintal obstruído por raiz e gordura acumulada ao longo dos anos.',
        'A ADP desentope com máquina rotativa e, quando a rede pede, hidrojateamento de alta pressão, que limpa a parede do cano em vez de só furar a obstrução. Se o entupimento volta sempre no mesmo ponto, a vídeo inspeção mostra a causa dentro da tubulação — raiz, quebra ou desnível — para resolver de forma definitiva.',
      ]},
      { heading: 'Comércio da Av. das Indústrias e da Rua Pedro Gusso: caixa de gordura e rede sem parar o expediente', paragraphs: [
        'Restaurantes, lanchonetes, mercados e oficinas do eixo da Av. das Indústrias e da Rua Pedro Gusso não podem fechar as portas por causa de esgoto. A caixa de gordura comercial enche rápido e, quando transborda, o mau cheiro chega ao salão e a fiscalização pode autuar o estabelecimento.',
        'A ADP limpa e desentope caixas de gordura, ralos e redes de cozinhas comerciais com descarte adequado dos resíduos, em horário combinado com o comerciante para não atrapalhar o movimento — inclusive manutenção programada, para a caixa nunca chegar ao ponto de transbordar.',
      ]},
      { heading: 'Galpões industriais: rede de esgoto, águas pluviais e hidrojateamento', paragraphs: [
        'Nos galpões e indústrias do CIC, o entupimento costuma ser em escala maior: redes longas de esgoto, caixas de passagem, redes de águas pluviais e áreas de lavagem de peças e veículos. A gordura industrial e os resíduos sólidos formam obstruções que máquina pequena não resolve.',
        'Para esses casos a ADP trabalha com hidrojateamento de alta pressão, vídeo inspeção para mapear a rede e limpeza de caixas, com ordem de serviço e nota fiscal para a empresa. O atendimento programado de manutenção evita a parada emergencial da operação.',
      ]},
      { heading: 'Por que chamar a desentupidora que já está no CIC', paragraphs: [
        'Base no bairro significa equipe que conhece as ruas, os conjuntos e o perfil das redes da região — e logística simples para atender o CIC e os bairros vizinhos, como Sítio Cercado, Fazendinha, Campo Comprido, Augusta, Riviera e São Miguel. A mesma base atende toda Curitiba e a Região Metropolitana.',
        'Transparência continua igual em qualquer bairro: avaliação no local, explicação do que será feito e valor informado antes de começar, sem inventar prazo de chegada. A emergência é atendida conforme a escala e a disponibilidade do dia, com prioridade para retorno de esgoto.',
      ]},
      { heading: 'Valor do desentupimento no CIC: orçamento no local, antes de começar', paragraphs: [
        'O valor depende do ponto obstruído, da extensão da rede e do equipamento necessário — máquina rotativa, hidrojateamento ou vídeo inspeção. Por isso a ADP avalia no local e informa o orçamento antes de iniciar qualquer procedimento.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A ADP fica mesmo no CIC?', a: 'Sim. A base da ADP fica na Rua Luiz Maltaca, 36, no CIC, em Curitiba — é de lá que as equipes saem para atender o bairro e toda a cidade.' },
      { q: 'Vocês desentopem esgoto em galpões industriais do CIC?', a: 'Sim. Atendemos redes de esgoto e águas pluviais de galpões e indústrias com hidrojateamento, vídeo inspeção e limpeza de caixas, com ordem de serviço e nota fiscal.' },
      { q: 'Lanchonete no CIC pode agendar a limpeza da caixa de gordura?', a: 'Pode. A limpeza é combinada em horário que não atrapalhe o expediente e pode virar manutenção programada, para a caixa não transbordar. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Quanto custa desentupir um esgoto no CIC?', a: 'Depende do ponto, da extensão da rede e do equipamento necessário. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'O esgoto está voltando no meu conjunto habitacional. É urgente?', a: 'Retorno de esgoto tem prioridade na rota. Chame no WhatsApp (41) 98517-1966, informe a rua do conjunto, e a central combina o atendimento conforme a disponibilidade do dia.' },
    ],
  },
  encanador24Horas: {
    path: '/encanador-24-horas-curitiba',
    title: 'Encanador 24 horas em Curitiba | ADP Serviços',
    description: 'Encanador 24 horas em Curitiba: cano estourado, registro que não fecha, vazamento de madrugada e fim de semana. Emergência conforme escala e disponibilidade. WhatsApp (41) 98517-1966.',
    kicker: 'Encanador 24 horas · Curitiba e Região Metropolitana',
    h1: 'Encanador 24 horas em Curitiba: vazamento estourado não espera o dia amanhecer',
    intro: [
      'Cano que estoura de madrugada, registro que não fecha, flexível que rompe e alaga o banheiro, chuveiro vazando sem parar no domingo à noite: emergência hidráulica não escolhe horário. A ADP atende chamados de encanador 24 horas em Curitiba e na Região Metropolitana conforme a escala e a disponibilidade da equipe — chame no WhatsApp (41) 98517-1966 a qualquer hora e conte o que está acontecendo, que a central responde e combina o atendimento.',
      'Enquanto a equipe não chega, feche o registro geral do imóvel: é a medida que para a água e limita o estrago. Se o vazamento for na caixa acoplada ou em uma torneira específica, feche o registro daquele ponto. Não tente desmontar tubulação pressurizada por conta própria — contenha a água com baldes e panos e espere o encanador.',
    ],
    image: 'https://adpservicos.app.br/images/encanador-24-horas-curitiba-adp.jpg',
    imageAlt: 'Encanador da ADP reparando vazamento estourado sob a pia do banheiro durante a noite em Curitiba',
    whatsappMessage: 'Olá! Preciso de um encanador 24 horas em Curitiba, é uma emergência. Podem me ajudar?',
    sections: [
      { heading: 'Cano rompido e vazamento estourado: o que o encanador 24 horas resolve', paragraphs: [
        'As emergências mais comuns da madrugada são o cano rompido dentro da parede ou sob o piso, o flexível da torneira ou do vaso que estoura, a conexão que solta e o sifão que quebra vazando tudo de uma vez. O encanador fecha o ponto, avalia o dano e faz o reparo no trecho afetado, com teste ao final para confirmar que parou de vazar.',
        'Quando o vazamento é oculto — a água aparece, mas ninguém sabe de onde vem — a localização é feita com geofone e testes por trechos, para abrir só o ponto certo, mesmo em atendimento emergencial.',
      ]},
      { heading: 'Registro que não fecha, torneira e chuveiro: reparos que não podem esperar', paragraphs: [
        'Registro geral que não veda transforma qualquer vazamentinho em emergência sem controle: a troca ou o reparo do registro devolve o comando da água ao morador. Torneira que não fecha e chuveiro pingando sem parar também entram no atendimento 24 horas quando há risco de alagamento ou desperdício grande.',
        'A equipe leva conexões, registros, flexíveis e vedações usuais na viatura, para resolver a maioria dos reparos no mesmo atendimento. Quando o reparo definitivo pede uma peça específica, o ponto é isolado e vedado com segurança e a conclusão é combinada com o cliente.',
      ]},
      { heading: 'Madrugada, fim de semana e feriado: como funciona a emergência', paragraphs: [
        'O atendimento de madrugada e de fim de semana segue a escala da equipe: ao chamar no WhatsApp (41) 98517-1966 ou ligar para (41) 3345-1194, a central confirma a disponibilidade e combina o atendimento — sem prometer prazo fixo de chegada, porque o deslocamento depende da rota e do trânsito do momento.',
        'Para condomínios, o chamado pode ser feito pelo síndico, zelador ou porteiro quando o vazamento é em área comum ou na coluna do prédio, com registro em ordem de serviço para a administração.',
      ]},
      { heading: 'Encanador 24 horas nos bairros de Curitiba e na Região Metropolitana', paragraphs: [
        'A base da ADP fica no CIC, na Rua Luiz Maltaca, 36, e as equipes de emergência atendem no CIC, no Sítio Cercado, no Boqueirão, no Cajuru, no Pinheirinho, no Centro, no Portão, no Santa Felicidade, no Água Verde, no Batel, no Xaxim, no Uberaba, no Tatuquara, no Fazendinha, no Bairro Alto, no Capão Raso e em todos os demais bairros de Curitiba.',
        'Na Região Metropolitana, o atendimento emergencial alcança São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Piraquara e demais cidades da cobertura, conforme a escala do plantão.',
      ]},
      { heading: 'Valor do encanador 24 horas: informado antes de começar', paragraphs: [
        'O valor depende do reparo necessário, das peças e do ponto do vazamento. Mesmo na emergência, a ADP avalia, explica o que será feito e informa o valor antes de iniciar o reparo — o cliente aprova sabendo o que vai pagar.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, com telefone (41) 3345-1194 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; condomínios e empresas podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'Estourou um cano de madrugada em Curitiba. O que eu faço?', a: 'Feche o registro geral para parar a água, contenha o vazamento com baldes e panos e chame no WhatsApp (41) 98517-1966. A central confirma a disponibilidade do plantão e combina o atendimento.' },
      { q: 'O encanador 24 horas atende mesmo de madrugada e no fim de semana?', a: 'O atendimento emergencial funciona conforme a escala e a disponibilidade da equipe, incluindo madrugadas, fins de semana e feriados. A confirmação é feita na hora do chamado, sem promessa de prazo fixo de chegada.' },
      { q: 'Qual a diferença do encanador 24 horas para o encanador 24h da ADP?', a: 'É o mesmo plantão de emergência hidráulica da ADP. Esta página detalha os reparos de vazamento — cano rompido, registro, torneira e chuveiro — enquanto a página do encanador 24h cobre a emergência hidráulica em geral.' },
      { q: 'Quanto custa um encanador 24 horas em Curitiba?', a: 'Depende do reparo, das peças e do ponto do vazamento. O técnico avalia e informa o valor antes de começar, mesmo no atendimento emergencial.' },
      { q: 'Vocês trocam registro que não fecha e flexível estourado?', a: 'Sim. Registro, flexível, sifão, torneira e chuveiro estão entre os reparos mais comuns do plantão, e a viatura leva as peças usuais para resolver no mesmo atendimento.' },
    ],
  },

  desentupidoraSjp: {
    path: '/desentupidora-em-sao-jose-dos-pinhais',
    title: 'Desentupidora em São José dos Pinhais | ADP Serviços',
    description: 'Desentupidora em São José dos Pinhais: esgoto, ralo, pia, vaso e caixa de gordura em casas, condomínios e empresas. Atendimento a partir da base no CIC, em Curitiba. WhatsApp (41) 98517-1966.',
    kicker: 'Desentupidora em São José dos Pinhais · Região Metropolitana de Curitiba',
    h1: 'Desentupidora em São José dos Pinhais: esgoto, gordura e fossa resolvidos com equipamento profissional',
    intro: [
      'São José dos Pinhais é a maior cidade da Região Metropolitana atendida pela ADP: são bairros residenciais extensos como Afonso Pena, Parque da Fonte, Cidade Jardim, Guatupê, Iná e Quississana, condomínios verticais no Centro e no Afonso Pena, e um dos maiores polos industriais do Paraná no eixo da BR-376. Esgoto voltando, ralo lento, caixa de gordura transbordando e fossa cheia são chamados de todos os dias na cidade — e a ADP atende São José dos Pinhais a partir da base na Rua Luiz Maltaca, 36, no CIC, em Curitiba, vizinha ao município.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. A central combina o atendimento conforme a rota do dia; no local, o técnico identifica o ponto do entupimento, explica o serviço e informa o valor antes de começar — sem inventar preço nem prazo fixo de chegada.',
    ],
    image: 'https://adpservicos.app.br/images/desentupidora-em-sao-jose-dos-pinhais-adp.jpg',
    imageAlt: 'Técnico da ADP desentupindo caixa de esgoto de rua com máquina rotativa em bairro residencial de São José dos Pinhais, com a viatura ao lado',
    whatsappMessage: 'Olá! Preciso de uma desentupidora aqui em São José dos Pinhais. Podem me ajudar?',
    sections: [
      { heading: 'Casas e sobrados: esgoto, ralo e caixa de gordura nos bairros de São José dos Pinhais', paragraphs: [
        'Nos bairros residenciais de São José dos Pinhais — Afonso Pena, Águas Belas, Aristocrata, Aviação, Barro Preto, Bom Jesus, Cachoeira, Cidade Jardim, Colônia Rio Grande, Cruzeiro, Dom Rodrigo, Guatupê, Iná, Ipê, Itália, Jardim Carmem, Parque da Fonte, Pedro Moro, Quississana, Rio Pequeno, Roseira, Santo Antônio, São Cristóvão, São Domingos, São Marcos, São Pedro e Zacarias — os entupimentos mais comuns são a caixa de gordura da cozinha saturada, o esgoto do quintal obstruído por raiz e o ralo do banheiro lento.',
        'A ADP desentope com máquina rotativa e, quando a rede pede, hidrojateamento de alta pressão, que limpa a parede do cano em vez de só furar a obstrução. Se o entupimento volta sempre no mesmo ponto, a vídeo inspeção mostra a causa dentro da tubulação — raiz, quebra ou desnível — para resolver de forma definitiva.',
      ]},
      { heading: 'Condomínios no Centro e no Afonso Pena: rede coletiva, colunas e preventivo', paragraphs: [
        'Nos condomínios verticais do Centro, do Afonso Pena e da Aviação, o entupimento pode ser da unidade, da coluna do prédio ou da rede coletiva — e cada caso pede uma conduta. A ADP identifica o trecho afetado, desentope com o equipamento adequado e, quando o problema é recorrente, propõe o plano preventivo de limpeza programada das redes e caixas para o síndico.',
        'O atendimento a condomínios sai com ordem de serviço e nota fiscal para a administração, e os horários são combinados para reduzir o incômodo aos moradores, inclusive em áreas comuns, garagens e casas de bombas.',
      ]},
      { heading: 'Comércio da Av. Rui Barbosa e da Rua XV de Novembro: gordura sem parar o expediente', paragraphs: [
        'Restaurantes, lanchonetes, padarias e mercados do eixo comercial da Av. Rui Barbosa e da Rua XV de Novembro, no Centro de São José dos Pinhais, não podem fechar as portas por causa de esgoto. A caixa de gordura comercial enche rápido e, quando transborda, o mau cheiro chega ao salão e a fiscalização pode autuar o estabelecimento.',
        'A ADP limpa e desentope caixas de gordura, ralos e redes de cozinhas comerciais com descarte adequado dos resíduos, em horário combinado com o comerciante — inclusive manutenção programada, para a caixa nunca chegar ao ponto de transbordar.',
      ]},
      { heading: 'Indústrias e galpões no eixo da BR-376 e limpeza de fossa', paragraphs: [
        'No polo industrial de São José dos Pinhais, no eixo da BR-376 e nos galpões logísticos da região do Aeroporto Internacional Afonso Pena, o entupimento costuma ser em escala maior: redes longas de esgoto, caixas de passagem, redes de águas pluviais e áreas de lavagem. A ADP trabalha com hidrojateamento de alta pressão, vídeo inspeção para mapear a rede e limpeza de caixas, com ordem de serviço e nota fiscal.',
        'Nas chácaras e casas da Borda do Campo, da Campina do Taquaral e das áreas mais afastadas do centro urbano, a limpeza de fossa com caminhão auto-vácuo mantém o sistema funcionando: aspiração completa do lodo e das crostas, com descarte em local licenciado.',
      ]},
      { heading: 'Valor do desentupimento em São José dos Pinhais: orçamento no local, antes de começar', paragraphs: [
        'O valor depende do ponto obstruído, da extensão da rede e do equipamento necessário — máquina rotativa, hidrojateamento ou vídeo inspeção. Por isso a ADP avalia no local e informa o orçamento antes de iniciar qualquer procedimento.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A ADP atende desentupimento em São José dos Pinhais todos os dias?', a: 'Sim. São José dos Pinhais faz parte da cobertura diária da ADP, a partir da base no CIC, em Curitiba. Chame no WhatsApp (41) 98517-1966 e a central combina o atendimento conforme a rota do dia.' },
      { q: 'Vocês desentopem esgoto em indústrias e galpões de São José dos Pinhais?', a: 'Sim. Atendemos redes de esgoto e águas pluviais de indústrias e galpões com hidrojateamento, vídeo inspeção e limpeza de caixas, com ordem de serviço e nota fiscal.' },
      { q: 'Fazem limpeza de fossa na Borda do Campo e em áreas de chácaras?', a: 'Fazem. A limpeza de fossa com caminhão auto-vácuo atende casas e chácaras da Borda do Campo, Campina do Taquaral e demais regiões de São José dos Pinhais, com descarte em local licenciado.' },
      { q: 'Quanto custa desentupir um esgoto em São José dos Pinhais?', a: 'Depende do ponto, da extensão da rede e do equipamento necessário. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Condomínio no Afonso Pena pode contratar manutenção preventiva?', a: 'Pode. A ADP monta limpeza programada de redes, caixas de gordura e caixas de passagem para condomínios, com ordem de serviço e nota fiscal. Chame no WhatsApp (41) 98517-1966.' },
    ],
  },
  encanadorSjp: {
    path: '/encanador-em-sao-jose-dos-pinhais',
    title: 'Encanador em São José dos Pinhais | ADP Serviços',
    description: 'Encanador em São José dos Pinhais: vazamento, registro, torneira, chuveiro, caixa d\u2019água e reparos hidráulicos em casas, condomínios e empresas. WhatsApp (41) 98517-1966.',
    kicker: 'Encanador em São José dos Pinhais · Região Metropolitana de Curitiba',
    h1: 'Encanador em São José dos Pinhais: vazamento e reparo hidráulico sem quebra-quebra desnecessário',
    intro: [
      'Conta de água que disparou, parede úmida, registro que não fecha, torneira pingando a noite inteira e chuveiro vazando: em São José dos Pinhais, os chamados de encanador da ADP chegam de casas e sobrados do Afonso Pena, do Parque da Fonte, da Cidade Jardim e do Guatupê, de apartamentos no Centro e de empresas do polo industrial. A base fica na Rua Luiz Maltaca, 36, no CIC, em Curitiba, vizinha ao município, e as equipes atendem a cidade na rota diária da Região Metropolitana.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. No local, o encanador localiza o problema — com caça-vazamentos por geofone quando o vazamento é oculto — explica o reparo e informa o valor antes de começar.',
    ],
    image: 'https://adpservicos.app.br/images/encanador-em-sao-jose-dos-pinhais-adp.jpg',
    imageAlt: 'Encanador da ADP reparando o sifão da pia da cozinha de um apartamento em São José dos Pinhais, com a caixa de ferramentas ao lado',
    whatsappMessage: 'Olá! Preciso de um encanador aqui em São José dos Pinhais. Podem me ajudar?',
    sections: [
      { heading: 'Vazamento oculto: caça-vazamentos com geofone, sem quebrar a casa inteira', paragraphs: [
        'Quando a conta de água sobe sem explicação ou aparece umidade na parede e no piso, o vazamento costuma estar dentro da parede ou sob o contrapiso. O caça-vazamentos da ADP localiza o ponto com geofone e testes por trechos, para abrir só onde está o problema — em casas, sobrados e apartamentos de São José dos Pinhais.',
        'Localizado o ponto, o encanador faz o reparo no trecho afetado e testa a rede ao final. O laudo do serviço ajuda também em pedidos de revisão de conta junto à concessionária, quando o vazamento era oculto.',
      ]},
      { heading: 'Registro, torneira, chuveiro e flexível: os reparos do dia a dia', paragraphs: [
        'Registro geral que não veda, torneira que não fecha, chuveiro pingando, flexível estourado e sifão vazando estão entre os reparos mais pedidos na cidade. A viatura leva registros, flexíveis, sifões, torneiras e vedações usuais, para resolver a maioria dos casos no mesmo atendimento.',
        'Em apartamentos do Centro, do Afonso Pena e da Aviação, o reparo em prumadas e colunas é combinado com o síndico ou zelador quando envolve área comum, com registro em ordem de serviço para o condomínio.',
      ]},
      { heading: 'Caixa d\u2019água, boia e rede de água fria e quente', paragraphs: [
        'Boia que não fecha e caixa d\u2019água transbordando, falta de pressão em um ponto da casa e rede antiga com vazamentos repetidos pedem revisão completa da instalação. A ADP troca boias e registros, repara trechos da rede e limpa e desinfeta caixas d\u2019água de casas, condomínios e empresas de São José dos Pinhais.',
        'Em imóveis mais antigos dos bairros tradicionais da cidade, a avaliação identifica os trechos comprometidos para o morador decidir entre o reparo pontual e a troca programada da tubulação — sempre com o valor informado antes de começar.',
      ]},
      { heading: 'Encanador para empresas e condomínios: ordem de serviço e nota fiscal', paragraphs: [
        'Empresas do polo industrial, comércios do Centro e condomínios de São José dos Pinhais contam com atendimento programado e emergencial de encanador, com ordem de serviço e nota fiscal. Vazamento em área comum, coluna do prédio e rede de água de galpões entram na mesma rota das equipes.',
        'A emergência hidráulica é atendida conforme a escala e a disponibilidade do dia, sem promessa de prazo fixo de chegada: feche o registro geral, contenha a água e chame no WhatsApp (41) 98517-1966, que a central confirma a disponibilidade e combina o atendimento.',
      ]},
      { heading: 'Valor do encanador em São José dos Pinhais: informado antes de começar', paragraphs: [
        'O valor depende do reparo necessário, das peças e do ponto do vazamento. A ADP avalia, explica o que será feito e informa o valor antes de iniciar — o cliente aprova sabendo o que vai pagar.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A conta de água disparou em São José dos Pinhais. Pode ser vazamento oculto?', a: 'Pode. Hidrômetro girando com tudo fechado e umidade nova na parede ou no piso são sinais clássicos. O caça-vazamentos com geofone localiza o ponto sem quebrar a casa inteira. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Vocês trocam registro, boia de caixa d\u2019água e flexível?', a: 'Sim. Registro, boia, flexível, sifão, torneira e chuveiro estão entre os reparos mais comuns, e a viatura leva as peças usuais para resolver no mesmo atendimento.' },
      { q: 'Encanador atende condomínios e empresas em São José dos Pinhais?', a: 'Atende. Condomínios e empresas contam com ordem de serviço e nota fiscal, e reparos em áreas comuns e colunas são combinados com o síndico ou a administração.' },
      { q: 'Quanto custa um encanador em São José dos Pinhais?', a: 'Depende do reparo, das peças e do ponto do vazamento. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Estourou um cano em casa. O que eu faço até o encanador chegar?', a: 'Feche o registro geral para parar a água, contenha o vazamento com baldes e panos e chame no WhatsApp (41) 98517-1966. A central confirma a disponibilidade e combina o atendimento conforme a escala do dia.' },
    ],
  },

  desentupidoraPinhais: {
    path: '/desentupidora-em-pinhais',
    title: 'Desentupidora em Pinhais | ADP Serviços',
    description: 'Desentupidora em Pinhais: esgoto, ralo, pia, vaso e caixa de gordura em casas, condomínios e empresas. Atendimento a partir da base no CIC, em Curitiba. WhatsApp (41) 98517-1966.',
    kicker: 'Desentupidora em Pinhais · Região Metropolitana de Curitiba',
    h1: 'Desentupidora em Pinhais: esgoto, gordura e ralo resolvidos com equipamento profissional',
    intro: [
      'Pinhais é uma das cidades mais populosas da Região Metropolitana atendidas pela ADP: bairros residenciais como Weissópolis, Maria Antonieta, Vargem Grande, Emiliano Perneta, Pineville, Atuba, Alto Tarumã e Jardim Karla, condomínios como o Alphaville Graciosa e o comércio forte da Av. Camilo di Lellis e da Av. Jacob Macanhan. Esgoto voltando, ralo lento e caixa de gordura transbordando são chamados de todos os dias na cidade — e a ADP atende Pinhais a partir da base na Rua Luiz Maltaca, 36, no CIC, em Curitiba.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. A central combina o atendimento conforme a rota do dia; no local, o técnico identifica o ponto do entupimento, explica o serviço e informa o valor antes de começar — sem inventar preço nem prazo fixo de chegada.',
    ],
    image: 'https://adpservicos.app.br/images/desentupidora-em-pinhais-adp.jpg',
    imageAlt: 'Técnico da ADP desentupindo caixa de esgoto de rua com máquina rotativa em bairro residencial de Pinhais, com a viatura ao lado',
    whatsappMessage: 'Olá! Preciso de uma desentupidora aqui em Pinhais. Podem me ajudar?',
    sections: [
      { heading: 'Casas e sobrados: esgoto, ralo e caixa de gordura nos bairros de Pinhais', paragraphs: [
        'Nos bairros residenciais de Pinhais — Weissópolis, Maria Antonieta, Vargem Grande, Emiliano Perneta, Pineville, Atuba, Alto Tarumã, Jardim Karla, Centro, Estância Pinhais, Graciosa, Bonilauri, Cláudia, Palmital, Rural e Vila Tarumã — os entupimentos mais comuns são a caixa de gordura da cozinha saturada, o esgoto do quintal obstruído por raiz e o ralo do banheiro lento.',
        'A ADP desentope com máquina rotativa e, quando a rede pede, hidrojateamento de alta pressão, que limpa a parede do cano em vez de só furar a obstrução. Se o entupimento volta sempre no mesmo ponto, a vídeo inspeção mostra a causa dentro da tubulação — raiz, quebra ou desnível — para resolver de forma definitiva.',
      ]},
      { heading: 'Condomínios em Pinhais: rede coletiva, colunas e preventivo', paragraphs: [
        'Nos condomínios de Pinhais, como os residenciais do Alphaville Graciosa, do Atuba e do Weissópolis, o entupimento pode ser da unidade, da coluna do prédio ou da rede coletiva — e cada caso pede uma conduta. A ADP identifica o trecho afetado, desentope com o equipamento adequado e, quando o problema é recorrente, propõe o plano preventivo de limpeza programada das redes e caixas para o síndico.',
        'O atendimento a condomínios sai com ordem de serviço e nota fiscal para a administração, e os horários são combinados para reduzir o incômodo aos moradores, inclusive em áreas comuns, garagens e casas de bombas.',
      ]},
      { heading: 'Comércio da Av. Camilo di Lellis e da Av. Jacob Macanhan: gordura sem parar o expediente', paragraphs: [
        'Restaurantes, lanchonetes, padarias e mercados do eixo comercial da Av. Camilo di Lellis e da Av. Jacob Macanhan, em Pinhais, não podem fechar as portas por causa de esgoto. A caixa de gordura comercial enche rápido e, quando transborda, o mau cheiro chega ao salão e a fiscalização pode autuar o estabelecimento.',
        'A ADP limpa e desentope caixas de gordura, ralos e redes de cozinhas comerciais com descarte adequado dos resíduos, em horário combinado com o comerciante — inclusive manutenção programada, para a caixa nunca chegar ao ponto de transbordar.',
      ]},
      { heading: 'Empresas e galpões no eixo da Rodovia João Leopoldo Jacomel', paragraphs: [
        'No eixo industrial e logístico de Pinhais, ao longo da Rodovia Dep. João Leopoldo Jacomel e das avenidas Ayrton Senna da Silva e Maringá, o entupimento costuma ser em escala maior: redes longas de esgoto, caixas de passagem, redes de águas pluviais e áreas de lavagem. A ADP trabalha com hidrojateamento de alta pressão, vídeo inspeção para mapear a rede e limpeza de caixas, com ordem de serviço e nota fiscal.',
        'Nas chácaras e casas das áreas mais afastadas do centro urbano de Pinhais, a limpeza de fossa com caminhão auto-vácuo mantém o sistema funcionando: aspiração completa do lodo e das crostas, com descarte em local licenciado.',
      ]},
      { heading: 'Valor do desentupimento em Pinhais: orçamento no local, antes de começar', paragraphs: [
        'O valor depende do ponto obstruído, da extensão da rede e do equipamento necessário — máquina rotativa, hidrojateamento ou vídeo inspeção. Por isso a ADP avalia no local e informa o orçamento antes de iniciar qualquer procedimento.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A ADP atende desentupimento em Pinhais todos os dias?', a: 'Sim. Pinhais faz parte da cobertura diária da ADP, a partir da base no CIC, em Curitiba. Chame no WhatsApp (41) 98517-1966 e a central combina o atendimento conforme a rota do dia.' },
      { q: 'Vocês desentopem esgoto em empresas e galpões de Pinhais?', a: 'Sim. Atendemos redes de esgoto e águas pluviais de empresas e galpões com hidrojateamento, vídeo inspeção e limpeza de caixas, com ordem de serviço e nota fiscal.' },
      { q: 'Fazem limpeza de caixa de gordura em restaurantes de Pinhais?', a: 'Fazem. Limpamos e desentupimos caixas de gordura de restaurantes, lanchonetes e mercados, com descarte adequado e opção de manutenção programada. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Quanto custa desentupir um esgoto em Pinhais?', a: 'Depende do ponto, da extensão da rede e do equipamento necessário. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Condomínio em Pinhais pode contratar manutenção preventiva?', a: 'Pode. A ADP monta limpeza programada de redes, caixas de gordura e caixas de passagem para condomínios, com ordem de serviço e nota fiscal. Chame no WhatsApp (41) 98517-1966.' },
    ],
  },
  encanadorPinhais: {
    path: '/encanador-em-pinhais',
    title: 'Encanador em Pinhais | ADP Serviços',
    description: 'Encanador em Pinhais: vazamento, registro, torneira, chuveiro, caixa d\u2019água e reparos hidráulicos em casas, condomínios e empresas. WhatsApp (41) 98517-1966.',
    kicker: 'Encanador em Pinhais · Região Metropolitana de Curitiba',
    h1: 'Encanador em Pinhais: vazamento e reparo hidráulico sem quebra-quebra desnecessário',
    intro: [
      'Conta de água que disparou, parede úmida, registro que não fecha, torneira pingando a noite inteira e chuveiro vazando: em Pinhais, os chamados de encanador da ADP chegam de casas e sobrados do Weissópolis, da Maria Antonieta, da Vargem Grande e do Emiliano Perneta, de apartamentos e condomínios do Atuba e do Pineville e de empresas do eixo industrial. A base fica na Rua Luiz Maltaca, 36, no CIC, em Curitiba, e as equipes atendem Pinhais na rota diária da Região Metropolitana.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. No local, o encanador localiza o problema — com caça-vazamentos por geofone quando o vazamento é oculto — explica o reparo e informa o valor antes de começar.',
    ],
    image: 'https://adpservicos.app.br/images/encanador-em-pinhais-adp.jpg',
    imageAlt: 'Encanador da ADP localizando vazamento oculto com geofone na parede de uma casa em Pinhais, com a caixa de ferramentas ao lado',
    whatsappMessage: 'Olá! Preciso de um encanador aqui em Pinhais. Podem me ajudar?',
    sections: [
      { heading: 'Vazamento oculto: caça-vazamentos com geofone, sem quebrar a casa inteira', paragraphs: [
        'Quando a conta de água sobe sem explicação ou aparece umidade na parede e no piso, o vazamento costuma estar dentro da parede ou sob o contrapiso. O caça-vazamentos da ADP localiza o ponto com geofone e testes por trechos, para abrir só onde está o problema — em casas, sobrados e apartamentos de Pinhais.',
        'Localizado o ponto, o encanador faz o reparo no trecho afetado e testa a rede ao final. O laudo do serviço ajuda também em pedidos de revisão de conta junto à concessionária, quando o vazamento era oculto.',
      ]},
      { heading: 'Registro, torneira, chuveiro e flexível: os reparos do dia a dia', paragraphs: [
        'Registro geral que não veda, torneira que não fecha, chuveiro pingando, flexível estourado e sifão vazando estão entre os reparos mais pedidos na cidade. A viatura leva registros, flexíveis, sifões, torneiras e vedações usuais, para resolver a maioria dos casos no mesmo atendimento.',
        'Em apartamentos e condomínios do Atuba, do Pineville e do Weissópolis, o reparo em prumadas e colunas é combinado com o síndico ou zelador quando envolve área comum, com registro em ordem de serviço para o condomínio.',
      ]},
      { heading: 'Caixa d\u2019água, boia e rede de água fria e quente', paragraphs: [
        'Boia que não fecha e caixa d\u2019água transbordando, falta de pressão em um ponto da casa e rede antiga com vazamentos repetidos pedem revisão completa da instalação. A ADP troca boias e registros, repara trechos da rede e limpa e desinfeta caixas d\u2019água de casas, condomínios e empresas de Pinhais.',
        'Em imóveis mais antigos dos bairros tradicionais da cidade, a avaliação identifica os trechos comprometidos para o morador decidir entre o reparo pontual e a troca programada da tubulação — sempre com o valor informado antes de começar.',
      ]},
      { heading: 'Encanador para empresas e condomínios: ordem de serviço e nota fiscal', paragraphs: [
        'Empresas do eixo industrial, comércios do Centro e condomínios de Pinhais contam com atendimento programado e emergencial de encanador, com ordem de serviço e nota fiscal. Vazamento em área comum, coluna do prédio e rede de água de galpões entram na mesma rota das equipes.',
        'A emergência hidráulica é atendida conforme a escala e a disponibilidade do dia, sem promessa de prazo fixo de chegada: feche o registro geral, contenha a água e chame no WhatsApp (41) 98517-1966, que a central confirma a disponibilidade e combina o atendimento.',
      ]},
      { heading: 'Valor do encanador em Pinhais: informado antes de começar', paragraphs: [
        'O valor depende do reparo necessário, das peças e do ponto do vazamento. A ADP avalia, explica o que será feito e informa o valor antes de iniciar — o cliente aprova sabendo o que vai pagar.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A conta de água disparou em Pinhais. Pode ser vazamento oculto?', a: 'Pode. Hidrômetro girando com tudo fechado e umidade nova na parede ou no piso são sinais clássicos. O caça-vazamentos com geofone localiza o ponto sem quebrar a casa inteira. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Vocês trocam registro, boia de caixa d\u2019água e flexível?', a: 'Sim. Registro, boia, flexível, sifão, torneira e chuveiro estão entre os reparos mais comuns, e a viatura leva as peças usuais para resolver no mesmo atendimento.' },
      { q: 'Encanador atende condomínios e empresas em Pinhais?', a: 'Atende. Condomínios e empresas contam com ordem de serviço e nota fiscal, e reparos em áreas comuns e colunas são combinados com o síndico ou a administração.' },
      { q: 'Quanto custa um encanador em Pinhais?', a: 'Depende do reparo, das peças e do ponto do vazamento. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Estourou um cano em casa. O que eu faço até o encanador chegar?', a: 'Feche o registro geral para parar a água, contenha o vazamento com baldes e panos e chame no WhatsApp (41) 98517-1966. A central confirma a disponibilidade e combina o atendimento conforme a escala do dia.' },
    ],
  },

  desentupidoraColombo: {
    path: '/desentupidora-em-colombo',
    title: 'Desentupidora em Colombo | ADP Serviços',
    description: 'Desentupidora em Colombo: esgoto, ralo, pia, vaso, caixa de gordura e fossa em casas, condomínios, comércio e empresas. Atendimento a partir da base no CIC, em Curitiba. WhatsApp (41) 98517-1966.',
    kicker: 'Desentupidora em Colombo · Região Metropolitana de Curitiba',
    h1: 'Desentupidora em Colombo: esgoto, gordura e ralo resolvidos com equipamento profissional',
    intro: [
      'Colombo é uma das maiores cidades da Região Metropolitana atendidas pela ADP: bairros populosos como Maracanã, Guaraituba, Roça Grande, Centro, Osasco, São Gabriel, Alto Maracanã, Atuba, Paloma, Rio Verde, Santa Terezinha, Monza e Jardim Curitiba, além das áreas de Colônia Faria, Canguiri, Capivari, Itajacuru, Arruda, Mauá e Vila Zumbi dos Palmares. Esgoto voltando, ralo lento, caixa de gordura transbordando e fossa cheia são chamados de todos os dias na cidade — e a ADP atende Colombo a partir da base na Rua Luiz Maltaca, 36, no CIC, em Curitiba.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. A central combina o atendimento conforme a rota do dia; no local, o técnico identifica o ponto do entupimento, explica o serviço e informa o valor antes de começar — sem inventar preço nem prazo fixo de chegada.',
    ],
    image: 'https://adpservicos.app.br/images/desentupidora-em-colombo-adp.jpg',
    imageAlt: 'Técnico da ADP desentupindo caixa de esgoto com máquina rotativa no quintal de uma casa em Colombo, com a viatura ao fundo',
    whatsappMessage: 'Olá! Preciso de uma desentupidora aqui em Colombo. Podem me ajudar?',
    sections: [
      { heading: 'Casas e sobrados: esgoto, ralo e caixa de gordura nos bairros de Colombo', paragraphs: [
        'Nos bairros residenciais de Colombo — Maracanã, Guaraituba, Roça Grande, Centro, Osasco, São Gabriel, Alto Maracanã, Atuba, Paloma, Rio Verde, Santa Terezinha, Monza, Jardim Curitiba, Arruda, Mauá e Vila Zumbi dos Palmares — os entupimentos mais comuns são a caixa de gordura da cozinha saturada, o esgoto do quintal obstruído por raiz e o ralo do banheiro lento.',
        'A ADP desentope com máquina rotativa e, quando a rede pede, hidrojateamento de alta pressão, que limpa a parede do cano em vez de só furar a obstrução. Se o entupimento volta sempre no mesmo ponto, a vídeo inspeção mostra a causa dentro da tubulação — raiz, quebra ou desnível — para resolver de forma definitiva.',
      ]},
      { heading: 'Condomínios em Colombo: rede coletiva, colunas e preventivo', paragraphs: [
        'Nos condomínios residenciais de Colombo, que se multiplicam no eixo do Maracanã, do Guaraituba e do Atuba, o entupimento pode ser da unidade, da coluna do prédio ou da rede coletiva — e cada caso pede uma conduta. A ADP identifica o trecho afetado, desentope com o equipamento adequado e, quando o problema é recorrente, propõe o plano preventivo de limpeza programada das redes e caixas para o síndico.',
        'O atendimento a condomínios sai com ordem de serviço e nota fiscal para a administração, e os horários são combinados para reduzir o incômodo aos moradores, inclusive em áreas comuns, garagens e casas de bombas.',
      ]},
      { heading: 'Comércio do Maracanã e do Guaraituba: gordura sem parar o expediente', paragraphs: [
        'Restaurantes, lanchonetes, padarias e mercados do comércio forte do Maracanã e do Guaraituba e do eixo da Estrada da Ribeira (BR-476) não podem fechar as portas por causa de esgoto. A caixa de gordura comercial enche rápido e, quando transborda, o mau cheiro chega ao salão e a fiscalização pode autuar o estabelecimento.',
        'A ADP limpa e desentope caixas de gordura, ralos e redes de cozinhas comerciais com descarte adequado dos resíduos, em horário combinado com o comerciante — inclusive manutenção programada, para a caixa nunca chegar ao ponto de transbordar.',
      ]},
      { heading: 'Empresas, galpões e áreas rurais: da Rodovia da Uva à fossa da chácara', paragraphs: [
        'Ao longo da Av. Marginal Direita, da Estrada da Ribeira (BR-476) e da Rodovia da Uva (PR-417), empresas e galpões de Colombo têm entupimentos em escala maior: redes longas de esgoto, caixas de passagem, redes de águas pluviais e áreas de lavagem. A ADP trabalha com hidrojateamento de alta pressão, vídeo inspeção para mapear a rede e limpeza de caixas, com ordem de serviço e nota fiscal.',
        'Nas chácaras e casas das áreas rurais e de colônia — Colônia Faria, Canguiri, Capivari e Itajacuru —, a limpeza de fossa com caminhão auto-vácuo mantém o sistema funcionando: aspiração completa do lodo e das crostas, com descarte em local licenciado.',
      ]},
      { heading: 'Valor do desentupimento em Colombo: orçamento no local, antes de começar', paragraphs: [
        'O valor depende do ponto obstruído, da extensão da rede e do equipamento necessário — máquina rotativa, hidrojateamento ou vídeo inspeção. Por isso a ADP avalia no local e informa o orçamento antes de iniciar qualquer procedimento.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A ADP atende desentupimento em Colombo todos os dias?', a: 'Sim. Colombo faz parte da cobertura diária da ADP, a partir da base no CIC, em Curitiba. Chame no WhatsApp (41) 98517-1966 e a central combina o atendimento conforme a rota do dia.' },
      { q: 'Vocês desentopem esgoto em empresas e galpões de Colombo?', a: 'Sim. Atendemos redes de esgoto e águas pluviais de empresas e galpões com hidrojateamento, vídeo inspeção e limpeza de caixas, com ordem de serviço e nota fiscal.' },
      { q: 'Fazem limpeza de fossa em chácaras e áreas rurais de Colombo?', a: 'Fazem. Atendemos Colônia Faria, Canguiri, Capivari, Itajacuru e demais áreas afastadas com caminhão auto-vácuo e descarte em local licenciado. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Quanto custa desentupir um esgoto em Colombo?', a: 'Depende do ponto, da extensão da rede e do equipamento necessário. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Condomínio em Colombo pode contratar manutenção preventiva?', a: 'Pode. A ADP monta limpeza programada de redes, caixas de gordura e caixas de passagem para condomínios, com ordem de serviço e nota fiscal. Chame no WhatsApp (41) 98517-1966.' },
    ],
  },
  encanadorColombo: {
    path: '/encanador-em-colombo',
    title: 'Encanador em Colombo | ADP Serviços',
    description: 'Encanador em Colombo: vazamento, registro, torneira, chuveiro, caixa d\u2019água e reparos hidráulicos em casas, condomínios e empresas. WhatsApp (41) 98517-1966.',
    kicker: 'Encanador em Colombo · Região Metropolitana de Curitiba',
    h1: 'Encanador em Colombo: vazamento e reparo hidráulico sem quebra-quebra desnecessário',
    intro: [
      'Conta de água que disparou, parede úmida, registro que não fecha, torneira pingando a noite inteira e chuveiro vazando: em Colombo, os chamados de encanador da ADP chegam de casas e sobrados do Maracanã, do Guaraituba, da Roça Grande, do Osasco e do São Gabriel, de condomínios do Alto Maracanã e do Atuba e de empresas e galpões do eixo da Estrada da Ribeira. A base fica na Rua Luiz Maltaca, 36, no CIC, em Curitiba, e as equipes atendem Colombo na rota diária da Região Metropolitana.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. No local, o encanador localiza o problema — com caça-vazamentos por geofone quando o vazamento é oculto — explica o reparo e informa o valor antes de começar.',
    ],
    image: 'https://adpservicos.app.br/images/encanador-em-colombo-adp.jpg',
    imageAlt: 'Encanador da ADP localizando vazamento oculto com geofone na parede externa de uma casa em Colombo, com a caixa de ferramentas ao lado',
    whatsappMessage: 'Olá! Preciso de um encanador aqui em Colombo. Podem me ajudar?',
    sections: [
      { heading: 'Vazamento oculto: caça-vazamentos com geofone, sem quebrar a casa inteira', paragraphs: [
        'Quando a conta de água sobe sem explicação ou aparece umidade na parede e no piso, o vazamento costuma estar dentro da parede ou sob o contrapiso. O caça-vazamentos da ADP localiza o ponto com geofone e testes por trechos, para abrir só onde está o problema — em casas, sobrados e apartamentos de Colombo.',
        'Localizado o ponto, o encanador faz o reparo no trecho afetado e testa a rede ao final. O laudo do serviço ajuda também em pedidos de revisão de conta junto à concessionária, quando o vazamento era oculto.',
      ]},
      { heading: 'Registro, torneira, chuveiro e flexível: os reparos do dia a dia', paragraphs: [
        'Registro geral que não veda, torneira que não fecha, chuveiro pingando, flexível estourado e sifão vazando estão entre os reparos mais pedidos na cidade. A viatura leva registros, flexíveis, sifões, torneiras e vedações usuais, para resolver a maioria dos casos no mesmo atendimento.',
        'Em apartamentos e condomínios do Alto Maracanã, do Atuba e do Guaraituba, o reparo em prumadas e colunas é combinado com o síndico ou zelador quando envolve área comum, com registro em ordem de serviço para o condomínio.',
      ]},
      { heading: 'Caixa d\u2019água, boia e rede de água fria e quente', paragraphs: [
        'Boia que não fecha e caixa d\u2019água transbordando, falta de pressão em um ponto da casa e rede antiga com vazamentos repetidos pedem revisão completa da instalação. A ADP troca boias e registros, repara trechos da rede e limpa e desinfeta caixas d\u2019água de casas, condomínios e empresas de Colombo.',
        'Em imóveis mais antigos dos bairros tradicionais da cidade e nas casas das áreas de colônia, a avaliação identifica os trechos comprometidos para o morador decidir entre o reparo pontual e a troca programada da tubulação — sempre com o valor informado antes de começar.',
      ]},
      { heading: 'Encanador para empresas e condomínios: ordem de serviço e nota fiscal', paragraphs: [
        'Empresas e galpões do eixo da Estrada da Ribeira (BR-476) e da Rodovia da Uva (PR-417), comércios do Centro, do Maracanã e do Guaraituba e condomínios de Colombo contam com atendimento programado e emergencial de encanador, com ordem de serviço e nota fiscal. Vazamento em área comum, coluna do prédio e rede de água de galpões entram na mesma rota das equipes.',
        'A emergência hidráulica é atendida conforme a escala e a disponibilidade do dia, sem promessa de prazo fixo de chegada: feche o registro geral, contenha a água e chame no WhatsApp (41) 98517-1966, que a central confirma a disponibilidade e combina o atendimento.',
      ]},
      { heading: 'Valor do encanador em Colombo: informado antes de começar', paragraphs: [
        'O valor depende do reparo necessário, das peças e do ponto do vazamento. A ADP avalia, explica o que será feito e informa o valor antes de iniciar — o cliente aprova sabendo o que vai pagar.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A conta de água disparou em Colombo. Pode ser vazamento oculto?', a: 'Pode. Hidrômetro girando com tudo fechado e umidade nova na parede ou no piso são sinais clássicos. O caça-vazamentos com geofone localiza o ponto sem quebrar a casa inteira. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Vocês trocam registro, boia de caixa d\u2019água e flexível?', a: 'Sim. Registro, boia, flexível, sifão, torneira e chuveiro estão entre os reparos mais comuns, e a viatura leva as peças usuais para resolver no mesmo atendimento.' },
      { q: 'Encanador atende condomínios e empresas em Colombo?', a: 'Atende. Condomínios e empresas contam com ordem de serviço e nota fiscal, e reparos em áreas comuns e colunas são combinados com o síndico ou a administração.' },
      { q: 'Quanto custa um encanador em Colombo?', a: 'Depende do reparo, das peças e do ponto do vazamento. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Estourou um cano em casa. O que eu faço até o encanador chegar?', a: 'Feche o registro geral para parar a água, contenha o vazamento com baldes e panos e chame no WhatsApp (41) 98517-1966. A central confirma a disponibilidade e combina o atendimento conforme a escala do dia.' },
    ],
  },

  desentupidoraAraucaria: {
    path: '/desentupidora-em-araucaria',
    title: 'Desentupidora em Araucária | ADP Serviços',
    description: 'Desentupidora em Araucária: esgoto, ralo, pia, vaso, caixa de gordura e fossa em casas, condomínios, comércio e indústrias do polo petroquímico. WhatsApp (41) 98517-1966.',
    kicker: 'Desentupidora em Araucária · Região Metropolitana de Curitiba',
    h1: 'Desentupidora em Araucária: do esgoto de casa à rede industrial, com equipamento profissional',
    intro: [
      'Araucária é a cidade do polo petroquímico da Região Metropolitana, com a refinaria REPAR, dezenas de indústrias no eixo da BR-476 (Rodovia do Xisto) e da BR-116 e bairros populosos como Centro, Costeira, Capela Velha, Iguaçu, Porto das Laranjeiras, Tindiquera, Sabiá, Thomaz Coelho, Fazenda Velha, Campina da Barra, Cachoeira, Barigui, Rio Abaixo e Colônia Cristina. Esgoto voltando, ralo lento, caixa de gordura transbordando e fossa cheia são chamados de todos os dias na cidade — e a ADP atende Araucária a partir da base na Rua Luiz Maltaca, 36, no CIC, em Curitiba.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. A central combina o atendimento conforme a rota do dia; no local, o técnico identifica o ponto do entupimento, explica o serviço e informa o valor antes de começar — sem inventar preço nem prazo fixo de chegada.',
    ],
    image: 'https://adpservicos.app.br/images/desentupidora-em-araucaria-adp.jpg',
    imageAlt: 'Técnico da ADP desentupindo caixa de esgoto com máquina rotativa no pátio de uma indústria em Araucária, com a refinaria ao fundo e a viatura ao lado',
    whatsappMessage: 'Olá! Preciso de uma desentupidora aqui em Araucária. Podem me ajudar?',
    sections: [
      { heading: 'Casas e sobrados: esgoto, ralo e caixa de gordura nos bairros de Araucária', paragraphs: [
        'Nos bairros residenciais de Araucária — Centro, Costeira, Capela Velha, Iguaçu, Porto das Laranjeiras, Tindiquera, Sabiá, Thomaz Coelho, Fazenda Velha, Campina da Barra, Cachoeira, Barigui e Rio Abaixo — os entupimentos mais comuns são a caixa de gordura da cozinha saturada, o esgoto do quintal obstruído por raiz e o ralo do banheiro lento.',
        'A ADP desentope com máquina rotativa e, quando a rede pede, hidrojateamento de alta pressão, que limpa a parede do cano em vez de só furar a obstrução. Se o entupimento volta sempre no mesmo ponto, a vídeo inspeção mostra a causa dentro da tubulação — raiz, quebra ou desnível — para resolver de forma definitiva.',
      ]},
      { heading: 'Indústrias e polo petroquímico: redes em escala, caixas de passagem e hidrojateamento', paragraphs: [
        'No polo petroquímico e industrial de Araucária, no entorno da REPAR e ao longo da BR-476 (Rodovia do Xisto) e da BR-116, o entupimento costuma ser em escala maior: redes longas de esgoto, caixas de passagem, redes de águas pluviais, áreas de lavagem e refeitórios industriais. A ADP trabalha com hidrojateamento de alta pressão, vídeo inspeção para mapear a rede e limpeza programada de caixas.',
        'O atendimento a indústrias e empresas sai com ordem de serviço e nota fiscal, com horários combinados com a manutenção e a segurança do trabalho da planta, para o serviço entrar na janela que menos atrapalha a operação.',
      ]},
      { heading: 'Condomínios em Araucária: rede coletiva, colunas e preventivo', paragraphs: [
        'Nos condomínios residenciais de Araucária, que crescem no Costeira, no Capela Velha e no Iguaçu, o entupimento pode ser da unidade, da coluna do prédio ou da rede coletiva — e cada caso pede uma conduta. A ADP identifica o trecho afetado, desentope com o equipamento adequado e, quando o problema é recorrente, propõe o plano preventivo de limpeza programada das redes e caixas para o síndico.',
        'O atendimento a condomínios sai com ordem de serviço e nota fiscal para a administração, e os horários são combinados para reduzir o incômodo aos moradores, inclusive em áreas comuns, garagens e casas de bombas.',
      ]},
      { heading: 'Comércio do Centro e áreas rurais: da caixa de gordura à fossa da colônia', paragraphs: [
        'Restaurantes, lanchonetes, padarias e mercados do comércio do Centro de Araucária não podem fechar as portas por causa de esgoto. A caixa de gordura comercial enche rápido e, quando transborda, o mau cheiro chega ao salão e a fiscalização pode autuar o estabelecimento. A ADP limpa e desentope caixas de gordura, ralos e redes de cozinhas comerciais com descarte adequado dos resíduos, em horário combinado — inclusive manutenção programada.',
        'Nas chácaras, sítios e casas das áreas rurais e de colônia, como a Colônia Cristina e o Rio Abaixo, a limpeza de fossa com caminhão auto-vácuo mantém o sistema funcionando: aspiração completa do lodo e das crostas, com descarte em local licenciado.',
      ]},
      { heading: 'Valor do desentupimento em Araucária: orçamento no local, antes de começar', paragraphs: [
        'O valor depende do ponto obstruído, da extensão da rede e do equipamento necessário — máquina rotativa, hidrojateamento ou vídeo inspeção. Por isso a ADP avalia no local e informa o orçamento antes de iniciar qualquer procedimento.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas, indústrias e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A ADP atende desentupimento em Araucária todos os dias?', a: 'Sim. Araucária faz parte da cobertura da ADP na Região Metropolitana, a partir da base no CIC, em Curitiba. Chame no WhatsApp (41) 98517-1966 e a central combina o atendimento conforme a rota do dia.' },
      { q: 'Vocês desentopem redes de indústrias e empresas em Araucária?', a: 'Sim. Atendemos redes de esgoto e águas pluviais de indústrias e empresas do polo petroquímico e do eixo da BR-476 e da BR-116 com hidrojateamento em escala, vídeo inspeção e limpeza de caixas de passagem, com ordem de serviço e nota fiscal.' },
      { q: 'Fazem limpeza de fossa em áreas rurais e colônias de Araucária?', a: 'Fazem. Atendemos Colônia Cristina, Rio Abaixo e demais áreas afastadas com caminhão auto-vácuo e descarte em local licenciado. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Quanto custa desentupir um esgoto em Araucária?', a: 'Depende do ponto, da extensão da rede e do equipamento necessário. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Condomínio em Araucária pode contratar manutenção preventiva?', a: 'Pode. A ADP monta limpeza programada de redes, caixas de gordura e caixas de passagem para condomínios, com ordem de serviço e nota fiscal. Chame no WhatsApp (41) 98517-1966.' },
    ],
  },
  encanadorAraucaria: {
    path: '/encanador-em-araucaria',
    title: 'Encanador em Araucária | ADP Serviços',
    description: 'Encanador em Araucária: vazamento, registro, torneira, chuveiro, caixa d\u2019água e reparos hidráulicos em casas, condomínios, comércio e indústrias. WhatsApp (41) 98517-1966.',
    kicker: 'Encanador em Araucária · Região Metropolitana de Curitiba',
    h1: 'Encanador em Araucária: vazamento e reparo hidráulico sem quebra-quebra desnecessário',
    intro: [
      'Conta de água que disparou, parede úmida, registro que não fecha, torneira pingando a noite inteira e chuveiro vazando: em Araucária, os chamados de encanador da ADP chegam de casas e sobrados do Centro, do Costeira, do Capela Velha, do Iguaçu e do Porto das Laranjeiras, de condomínios do Tindiquera e do Sabiá, do comércio do Centro e das indústrias do polo petroquímico, no eixo da BR-476 (Rodovia do Xisto) e da BR-116. A base fica na Rua Luiz Maltaca, 36, no CIC, em Curitiba, e as equipes atendem Araucária na rota da Região Metropolitana.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. No local, o encanador localiza o problema — com caça-vazamentos por geofone quando o vazamento é oculto — explica o reparo e informa o valor antes de começar.',
    ],
    image: 'https://adpservicos.app.br/images/encanador-em-araucaria-adp.jpg',
    imageAlt: 'Encanador da ADP localizando vazamento oculto com geofone e fone de ouvido na parede externa de uma casa em Araucária, com a caixa de ferramentas ao lado',
    whatsappMessage: 'Olá! Preciso de um encanador aqui em Araucária. Podem me ajudar?',
    sections: [
      { heading: 'Vazamento oculto: caça-vazamentos com geofone, sem quebrar a casa inteira', paragraphs: [
        'Quando a conta de água sobe sem explicação ou aparece umidade na parede e no piso, o vazamento costuma estar dentro da parede ou sob o contrapiso. O caça-vazamentos da ADP localiza o ponto com geofone e testes por trechos, para abrir só onde está o problema — em casas, sobrados e apartamentos de Araucária.',
        'Localizado o ponto, o encanador faz o reparo no trecho afetado e testa a rede ao final. O laudo do serviço ajuda também em pedidos de revisão de conta junto à concessionária, quando o vazamento era oculto.',
      ]},
      { heading: 'Registro, torneira, chuveiro e flexível: os reparos do dia a dia', paragraphs: [
        'Registro geral que não veda, torneira que não fecha, chuveiro pingando, flexível estourado e sifão vazando estão entre os reparos mais pedidos na cidade. A viatura leva registros, flexíveis, sifões, torneiras e vedações usuais, para resolver a maioria dos casos no mesmo atendimento.',
        'Em apartamentos e condomínios do Costeira, do Capela Velha e do Tindiquera, o reparo em prumadas e colunas é combinado com o síndico ou zelador quando envolve área comum, com registro em ordem de serviço para o condomínio.',
      ]},
      { heading: 'Caixa d\u2019água, boia e rede de água fria e quente', paragraphs: [
        'Boia que não fecha e caixa d\u2019água transbordando, falta de pressão em um ponto da casa e rede antiga com vazamentos repetidos pedem revisão completa da instalação. A ADP troca boias e registros, repara trechos da rede e limpa e desinfeta caixas d\u2019água de casas, condomínios, comércio e empresas de Araucária.',
        'Em imóveis mais antigos dos bairros tradicionais da cidade e nas casas das áreas de colônia, a avaliação identifica os trechos comprometidos para o morador decidir entre o reparo pontual e a troca programada da tubulação — sempre com o valor informado antes de começar.',
      ]},
      { heading: 'Encanador para indústrias, empresas e condomínios: ordem de serviço e nota fiscal', paragraphs: [
        'Indústrias e empresas do polo petroquímico e do eixo da BR-476 e da BR-116, comércios do Centro e condomínios de Araucária contam com atendimento programado e emergencial de encanador, com ordem de serviço e nota fiscal. Vazamento em área comum, coluna do prédio, rede de água de galpões e refeitórios industriais entram na mesma rota das equipes.',
        'A emergência hidráulica é atendida conforme a escala e a disponibilidade do dia, sem promessa de prazo fixo de chegada: feche o registro geral, contenha a água e chame no WhatsApp (41) 98517-1966, que a central confirma a disponibilidade e combina o atendimento.',
      ]},
      { heading: 'Valor do encanador em Araucária: informado antes de começar', paragraphs: [
        'O valor depende do reparo necessário, das peças e do ponto do vazamento. A ADP avalia, explica o que será feito e informa o valor antes de iniciar — o cliente aprova sabendo o que vai pagar.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas, indústrias e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A conta de água disparou em Araucária. Pode ser vazamento oculto?', a: 'Pode. Hidrômetro girando com tudo fechado e umidade nova na parede ou no piso são sinais clássicos. O caça-vazamentos com geofone localiza o ponto sem quebrar a casa inteira. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Vocês trocam registro, boia de caixa d\u2019água e flexível?', a: 'Sim. Registro, boia, flexível, sifão, torneira e chuveiro estão entre os reparos mais comuns, e a viatura leva as peças usuais para resolver no mesmo atendimento.' },
      { q: 'Encanador atende indústrias, empresas e condomínios em Araucária?', a: 'Atende. Indústrias, empresas e condomínios contam com ordem de serviço e nota fiscal, e reparos em áreas comuns e colunas são combinados com o síndico ou a administração.' },
      { q: 'Quanto custa um encanador em Araucária?', a: 'Depende do reparo, das peças e do ponto do vazamento. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Estourou um cano em casa. O que eu faço até o encanador chegar?', a: 'Feche o registro geral para parar a água, contenha o vazamento com baldes e panos e chame no WhatsApp (41) 98517-1966. A central confirma a disponibilidade e combina o atendimento conforme a escala do dia.' },
    ],
  },
  desentupidoraFazendaRioGrande: {
    path: '/desentupidora-em-fazenda-rio-grande',
    title: 'Desentupidora em Fazenda Rio Grande | ADP Serviços',
    description: 'Desentupidora em Fazenda Rio Grande: esgoto, ralo, pia, vaso, caixa de gordura e fossa em casas, condomínios, comércio e empresas do eixo da BR-116. WhatsApp (41) 98517-1966.',
    kicker: 'Desentupidora em Fazenda Rio Grande · Região Metropolitana de Curitiba',
    h1: 'Desentupidora em Fazenda Rio Grande: esgoto, gordura e fossa resolvidos com equipamento profissional',
    intro: [
      'Fazenda Rio Grande é uma das cidades que mais crescem na Região Metropolitana, colada em Curitiba pelo eixo da BR-116 (Contorno Leste), com bairros populosos como Centro, Iguaçu, Gralha Azul, Eucaliptos, Estados, Santa Terezinha, Jardim Veneza, Hortência, Monte Carmelo, São Sebastião, Pioneiros, Dos Estados e Nações. Esgoto voltando, ralo lento, caixa de gordura transbordando e fossa cheia são chamados de todos os dias na cidade — e a ADP atende Fazenda Rio Grande a partir da base na Rua Luiz Maltaca, 36, no CIC, em Curitiba, a poucos minutos pela BR-116.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. A central combina o atendimento conforme a rota do dia; no local, o técnico identifica o ponto do entupimento, explica o serviço e informa o valor antes de começar — sem inventar preço nem prazo fixo de chegada.',
    ],
    image: 'https://adpservicos.app.br/images/desentupidora-em-fazenda-rio-grande-adp.jpg',
    imageAlt: 'Técnico da ADP desentupindo esgoto de rua com equipamento de hidrojateamento em rua residencial de Fazenda Rio Grande, com a viatura ao fundo',
    whatsappMessage: 'Olá! Preciso de uma desentupidora aqui em Fazenda Rio Grande. Podem me ajudar?',
    sections: [
      { heading: 'Casas e sobrados: esgoto, ralo e caixa de gordura nos bairros de Fazenda Rio Grande', paragraphs: [
        'Nos bairros residenciais de Fazenda Rio Grande — Centro, Iguaçu, Gralha Azul, Eucaliptos, Estados, Santa Terezinha, Jardim Veneza, Hortência, Monte Carmelo, São Sebastião, Pioneiros, Dos Estados e Nações — os entupimentos mais comuns são a caixa de gordura da cozinha saturada, o esgoto do quintal obstruído por raiz e o ralo do banheiro lento.',
        'A ADP desentope com máquina rotativa e, quando a rede pede, hidrojateamento de alta pressão, que limpa a parede do cano em vez de só furar a obstrução. Se o entupimento volta sempre no mesmo ponto, a vídeo inspeção mostra a causa dentro da tubulação — raiz, quebra ou desnível — para resolver de forma definitiva.',
      ]},
      { heading: 'Condomínios em Fazenda Rio Grande: rede coletiva, colunas e preventivo', paragraphs: [
        'Nos condomínios residenciais de Fazenda Rio Grande, que se multiplicam no Iguaçu, no Eucaliptos e no Gralha Azul com o crescimento da cidade, o entupimento pode ser da unidade, da coluna do prédio ou da rede coletiva — e cada caso pede uma conduta. A ADP identifica o trecho afetado, desentope com o equipamento adequado e, quando o problema é recorrente, propõe o plano preventivo de limpeza programada das redes e caixas para o síndico.',
        'O atendimento a condomínios sai com ordem de serviço e nota fiscal para a administração, e os horários são combinados para reduzir o incômodo aos moradores, inclusive em áreas comuns, garagens e casas de bombas.',
      ]},
      { heading: 'Comércio do Centro e empresas do eixo da BR-116: caixa de gordura e redes em escala', paragraphs: [
        'Restaurantes, lanchonetes, padarias e mercados do comércio do Centro de Fazenda Rio Grande não podem fechar as portas por causa de esgoto. A caixa de gordura comercial enche rápido e, quando transborda, o mau cheiro chega ao salão e a fiscalização pode autuar o estabelecimento. A ADP limpa e desentope caixas de gordura, ralos e redes de cozinhas comerciais com descarte adequado dos resíduos, em horário combinado — inclusive manutenção programada.',
        'Nas empresas e galpões do eixo da BR-116 e do Contorno Leste, o entupimento costuma ser em escala maior: redes longas de esgoto, caixas de passagem, redes de águas pluviais, áreas de lavagem e refeitórios. A ADP trabalha com hidrojateamento de alta pressão, vídeo inspeção para mapear a rede e limpeza programada de caixas, com ordem de serviço e nota fiscal.',
      ]},
      { heading: 'Limpeza de fossa nas áreas afastadas e rurais de Fazenda Rio Grande', paragraphs: [
        'Nas chácaras, sítios e casas das áreas mais afastadas e rurais de Fazenda Rio Grande, onde nem sempre chega a rede pública de esgoto, a limpeza de fossa com caminhão auto-vácuo mantém o sistema funcionando: aspiração completa do lodo e das crostas, com descarte em local licenciado.',
        'Ao chamar, informe se o caminhão consegue chegar perto da fossa ou se a mangueira precisa atravessar o terreno, para a equipe já sair preparada da base.',
      ]},
      { heading: 'Valor do desentupimento em Fazenda Rio Grande: orçamento no local, antes de começar', paragraphs: [
        'O valor depende do ponto obstruído, da extensão da rede e do equipamento necessário — máquina rotativa, hidrojateamento ou vídeo inspeção. Por isso a ADP avalia no local e informa o orçamento antes de iniciar qualquer procedimento.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A ADP atende desentupimento em Fazenda Rio Grande todos os dias?', a: 'Sim. Fazenda Rio Grande faz parte da cobertura da ADP na Região Metropolitana, a partir da base no CIC, em Curitiba, com acesso rápido pela BR-116. Chame no WhatsApp (41) 98517-1966 e a central combina o atendimento conforme a rota do dia.' },
      { q: 'Vocês desentopem redes de empresas e galpões em Fazenda Rio Grande?', a: 'Sim. Atendemos redes de esgoto e águas pluviais de empresas e galpões do eixo da BR-116 e do Contorno Leste com hidrojateamento em escala, vídeo inspeção e limpeza de caixas de passagem, com ordem de serviço e nota fiscal.' },
      { q: 'Fazem limpeza de fossa em áreas afastadas e rurais de Fazenda Rio Grande?', a: 'Fazem. Atendemos áreas afastadas e rurais da cidade com caminhão auto-vácuo e descarte em local licenciado. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Quanto custa desentupir um esgoto em Fazenda Rio Grande?', a: 'Depende do ponto, da extensão da rede e do equipamento necessário. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Condomínio em Fazenda Rio Grande pode contratar manutenção preventiva?', a: 'Pode. A ADP monta limpeza programada de redes, caixas de gordura e caixas de passagem para condomínios, com ordem de serviço e nota fiscal. Chame no WhatsApp (41) 98517-1966.' },
    ],
  },
  encanadorFazendaRioGrande: {
    path: '/encanador-em-fazenda-rio-grande',
    title: 'Encanador em Fazenda Rio Grande | ADP Serviços',
    description: 'Encanador em Fazenda Rio Grande: vazamento, registro, torneira, chuveiro, caixa d\u2019água e reparos hidráulicos em casas, condomínios, comércio e empresas. WhatsApp (41) 98517-1966.',
    kicker: 'Encanador em Fazenda Rio Grande · Região Metropolitana de Curitiba',
    h1: 'Encanador em Fazenda Rio Grande: vazamento e reparo hidráulico sem quebra-quebra desnecessário',
    intro: [
      'Conta de água que disparou, parede úmida, registro que não fecha, torneira pingando a noite inteira e chuveiro vazando: em Fazenda Rio Grande, os chamados de encanador da ADP chegam de casas e sobrados do Centro, do Iguaçu, do Gralha Azul, do Eucaliptos e dos Estados, de condomínios do Santa Terezinha e do Jardim Veneza, do comércio do Centro e das empresas e galpões do eixo da BR-116 (Contorno Leste). A base fica na Rua Luiz Maltaca, 36, no CIC, em Curitiba, e as equipes atendem Fazenda Rio Grande na rota da Região Metropolitana.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. No local, o encanador localiza o problema — com caça-vazamentos por geofone quando o vazamento é oculto — explica o reparo e informa o valor antes de começar.',
    ],
    image: 'https://adpservicos.app.br/images/encanador-em-fazenda-rio-grande-adp.jpg',
    imageAlt: 'Encanador da ADP localizando vazamento oculto com geofone e fone de ouvido na parede externa de uma casa em Fazenda Rio Grande, com a caixa de ferramentas ao lado',
    whatsappMessage: 'Olá! Preciso de um encanador aqui em Fazenda Rio Grande. Podem me ajudar?',
    sections: [
      { heading: 'Vazamento oculto: caça-vazamentos com geofone, sem quebrar a casa inteira', paragraphs: [
        'Quando a conta de água sobe sem explicação ou aparece umidade na parede e no piso, o vazamento costuma estar dentro da parede ou sob o contrapiso. O caça-vazamentos da ADP localiza o ponto com geofone e testes por trechos, para abrir só onde está o problema — em casas, sobrados e apartamentos de Fazenda Rio Grande.',
        'Localizado o ponto, o encanador faz o reparo no trecho afetado e testa a rede ao final. O laudo do serviço ajuda também em pedidos de revisão de conta junto à concessionária, quando o vazamento era oculto.',
      ]},
      { heading: 'Registro, torneira, chuveiro e flexível: os reparos do dia a dia', paragraphs: [
        'Registro geral que não veda, torneira que não fecha, chuveiro pingando, flexível estourado e sifão vazando estão entre os reparos mais pedidos na cidade. A viatura leva registros, flexíveis, sifões, torneiras e vedações usuais, para resolver a maioria dos casos no mesmo atendimento.',
        'Em apartamentos e condomínios do Iguaçu, do Eucaliptos e do Santa Terezinha, o reparo em prumadas e colunas é combinado com o síndico ou zelador quando envolve área comum, com registro em ordem de serviço para o condomínio.',
      ]},
      { heading: 'Caixa d\u2019água, boia e rede de água fria e quente', paragraphs: [
        'Boia que não fecha e caixa d\u2019água transbordando, falta de pressão em um ponto da casa e rede antiga com vazamentos repetidos pedem revisão completa da instalação. A ADP troca boias e registros, repara trechos da rede e limpa e desinfeta caixas d\u2019água de casas, condomínios, comércio e empresas de Fazenda Rio Grande.',
        'Nos bairros mais novos da cidade, com casas recém-entregues, a avaliação confere boias, registros e flexíveis da instalação original; nos imóveis mais antigos do Centro e dos bairros tradicionais, identifica os trechos comprometidos para o morador decidir entre o reparo pontual e a troca programada da tubulação — sempre com o valor informado antes de começar.',
      ]},
      { heading: 'Encanador para empresas, galpões e condomínios: ordem de serviço e nota fiscal', paragraphs: [
        'Empresas e galpões do eixo da BR-116 e do Contorno Leste, comércios do Centro e condomínios de Fazenda Rio Grande contam com atendimento programado e emergencial de encanador, com ordem de serviço e nota fiscal. Vazamento em área comum, coluna do prédio, rede de água de galpões e refeitórios entram na mesma rota das equipes.',
        'A emergência hidráulica é atendida conforme a escala e a disponibilidade do dia, sem promessa de prazo fixo de chegada: feche o registro geral, contenha a água e chame no WhatsApp (41) 98517-1966, que a central confirma a disponibilidade e combina o atendimento.',
      ]},
      { heading: 'Valor do encanador em Fazenda Rio Grande: informado antes de começar', paragraphs: [
        'O valor depende do reparo necessário, das peças e do ponto do vazamento. A ADP avalia, explica o que será feito e informa o valor antes de iniciar — o cliente aprova sabendo o que vai pagar.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A conta de água disparou em Fazenda Rio Grande. Pode ser vazamento oculto?', a: 'Pode. Hidrômetro girando com tudo fechado e umidade nova na parede ou no piso são sinais clássicos. O caça-vazamentos com geofone localiza o ponto sem quebrar a casa inteira. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Vocês trocam registro, boia de caixa d\u2019água e flexível?', a: 'Sim. Registro, boia, flexível, sifão, torneira e chuveiro estão entre os reparos mais comuns, e a viatura leva as peças usuais para resolver no mesmo atendimento.' },
      { q: 'Encanador atende empresas, galpões e condomínios em Fazenda Rio Grande?', a: 'Atende. Empresas, galpões e condomínios contam com ordem de serviço e nota fiscal, e reparos em áreas comuns e colunas são combinados com o síndico ou a administração.' },
      { q: 'Quanto custa um encanador em Fazenda Rio Grande?', a: 'Depende do reparo, das peças e do ponto do vazamento. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Estourou um cano em casa. O que eu faço até o encanador chegar?', a: 'Feche o registro geral para parar a água, contenha o vazamento com baldes e panos e chame no WhatsApp (41) 98517-1966. A central confirma a disponibilidade e combina o atendimento conforme a escala do dia.' },
    ],
  },
  desentupidoraCampoLargo: {
    path: '/desentupidora-em-campo-largo',
    title: 'Desentupidora em Campo Largo | ADP Serviços',
    description: 'Desentupidora em Campo Largo: esgoto, ralo, pia, vaso, caixa de gordura e fossa em casas, condomínios, comércio e indústrias cerâmicas do eixo da BR-277. WhatsApp (41) 98517-1966.',
    kicker: 'Desentupidora em Campo Largo · Região Metropolitana de Curitiba',
    h1: 'Desentupidora em Campo Largo: esgoto, gordura e fossa resolvidos com equipamento profissional',
    intro: [
      'Campo Largo é a Capital da Louça, cidade polo da cerâmica e do porcelanato no eixo da BR-277, a cerca de 30 km de Curitiba, com bairros populosos como Centro, Jardim Guarany, Itaqui, Botiatuva, Vila Bancária, São Jerônimo, Ferrari, Ouro Verde, Bom Jesus, São Caetano, Itaboa, Cercadinho, Rondinha, Dona Fina e Ferraria. Esgoto voltando, ralo lento, caixa de gordura transbordando e fossa cheia são chamados de todos os dias na cidade — e a ADP atende Campo Largo a partir da base na Rua Luiz Maltaca, 36, no CIC, em Curitiba, com acesso rápido pela BR-277.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. A central combina o atendimento conforme a rota do dia; no local, o técnico identifica o ponto do entupimento, explica o serviço e informa o valor antes de começar — sem inventar preço nem prazo fixo de chegada.',
    ],
    image: 'https://adpservicos.app.br/images/desentupidora-em-campo-largo-adp.jpg',
    imageAlt: 'Técnico da ADP desentupindo esgoto de rua com equipamento de hidrojateamento em rua residencial de Campo Largo, com a viatura ao fundo',
    whatsappMessage: 'Olá! Preciso de uma desentupidora aqui em Campo Largo. Podem me ajudar?',
    sections: [
      { heading: 'Casas e sobrados: esgoto, ralo e caixa de gordura nos bairros de Campo Largo', paragraphs: [
        'Nos bairros residenciais de Campo Largo — Centro, Jardim Guarany, Itaqui, Botiatuva, Vila Bancária, São Jerônimo, Ferrari, Ouro Verde, Bom Jesus, São Caetano, Itaboa, Cercadinho, Rondinha, Dona Fina e Ferraria — os entupimentos mais comuns são a caixa de gordura da cozinha saturada, o esgoto do quintal obstruído por raiz e o ralo do banheiro lento.',
        'A ADP desentope com máquina rotativa e, quando a rede pede, hidrojateamento de alta pressão, que limpa a parede do cano em vez de só furar a obstrução. Se o entupimento volta sempre no mesmo ponto, a vídeo inspeção mostra a causa dentro da tubulação — raiz, quebra ou desnível — para resolver de forma definitiva.',
      ]},
      { heading: 'Condomínios em Campo Largo: rede coletiva, colunas e preventivo', paragraphs: [
        'Nos condomínios residenciais de Campo Largo, que crescem no Jardim Guarany, no Itaqui e no Ouro Verde com a expansão da cidade, o entupimento pode ser da unidade, da coluna do prédio ou da rede coletiva — e cada caso pede uma conduta. A ADP identifica o trecho afetado, desentope com o equipamento adequado e, quando o problema é recorrente, propõe o plano preventivo de limpeza programada das redes e caixas para o síndico.',
        'O atendimento a condomínios sai com ordem de serviço e nota fiscal para a administração, e os horários são combinados para reduzir o incômodo aos moradores, inclusive em áreas comuns, garagens e casas de bombas.',
      ]},
      { heading: 'Comércio do Centro, indústrias cerâmicas e galpões do eixo da BR-277: redes em escala', paragraphs: [
        'Restaurantes, lanchonetes, padarias e mercados do comércio do Centro de Campo Largo não podem fechar as portas por causa de esgoto. A caixa de gordura comercial enche rápido e, quando transborda, o mau cheiro chega ao salão e a fiscalização pode autuar o estabelecimento. A ADP limpa e desentope caixas de gordura, ralos e redes de cozinhas comerciais com descarte adequado dos resíduos, em horário combinado — inclusive manutenção programada.',
        'Campo Largo é polo nacional da cerâmica e do porcelanato: indústrias como a Incepa e outras fábricas de revestimentos, além de empresas e galpões do eixo da BR-277, trabalham com redes longas de esgoto, caixas de passagem, redes de águas pluviais, áreas de lavagem, refeitórios e vestiários, onde o entupimento costuma ser em escala maior. A ADP trabalha com hidrojateamento de alta pressão, vídeo inspeção para mapear a rede e limpeza programada de caixas, com ordem de serviço e nota fiscal.',
      ]},
      { heading: 'Limpeza de fossa nos distritos e áreas rurais de Campo Largo', paragraphs: [
        'Nos distritos de Bateias, Três Córregos, São Silvestre e Ferraria e nas chácaras, sítios e casas das áreas rurais de Campo Largo, onde nem sempre chega a rede pública de esgoto, a limpeza de fossa com caminhão auto-vácuo mantém o sistema funcionando: aspiração completa do lodo e das crostas, com descarte em local licenciado.',
        'Ao chamar, informe se o caminhão consegue chegar perto da fossa ou se a mangueira precisa atravessar o terreno, para a equipe já sair preparada da base.',
      ]},
      { heading: 'Valor do desentupimento em Campo Largo: orçamento no local, antes de começar', paragraphs: [
        'O valor depende do ponto obstruído, da extensão da rede e do equipamento necessário — máquina rotativa, hidrojateamento ou vídeo inspeção. Por isso a ADP avalia no local e informa o orçamento antes de iniciar qualquer procedimento.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A ADP atende desentupimento em Campo Largo todos os dias?', a: 'Sim. Campo Largo faz parte da cobertura da ADP na Região Metropolitana, a partir da base no CIC, em Curitiba, com acesso rápido pela BR-277. Chame no WhatsApp (41) 98517-1966 e a central combina o atendimento conforme a rota do dia.' },
      { q: 'Vocês desentopem redes de indústrias e galpões em Campo Largo?', a: 'Sim. Atendemos redes de esgoto e águas pluviais de indústrias cerâmicas, empresas e galpões do eixo da BR-277 com hidrojateamento em escala, vídeo inspeção e limpeza de caixas de passagem, com ordem de serviço e nota fiscal.' },
      { q: 'Fazem limpeza de fossa nos distritos e áreas rurais de Campo Largo?', a: 'Fazem. Atendemos os distritos de Bateias, Três Córregos, São Silvestre e Ferraria e as áreas rurais da cidade com caminhão auto-vácuo e descarte em local licenciado. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Quanto custa desentupir um esgoto em Campo Largo?', a: 'Depende do ponto, da extensão da rede e do equipamento necessário. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Condomínio em Campo Largo pode contratar manutenção preventiva?', a: 'Pode. A ADP monta limpeza programada de redes, caixas de gordura e caixas de passagem para condomínios, com ordem de serviço e nota fiscal. Chame no WhatsApp (41) 98517-1966.' },
    ],
  },
  encanadorCampoLargo: {
    path: '/encanador-em-campo-largo',
    title: 'Encanador em Campo Largo | ADP Serviços',
    description: 'Encanador em Campo Largo: vazamento, registro, torneira, chuveiro, caixa d\u2019água e reparos hidráulicos em casas, condomínios, comércio e empresas. WhatsApp (41) 98517-1966.',
    kicker: 'Encanador em Campo Largo · Região Metropolitana de Curitiba',
    h1: 'Encanador em Campo Largo: vazamento e reparo hidráulico sem quebra-quebra desnecessário',
    intro: [
      'Conta de água que disparou, parede úmida, registro que não fecha, torneira pingando a noite inteira e chuveiro vazando: em Campo Largo, os chamados de encanador da ADP chegam de casas e sobrados do Centro, do Jardim Guarany, do Itaqui, do Botiatuva e da Vila Bancária, de condomínios do Ouro Verde e do Ferrari, do comércio do Centro e das indústrias e empresas do eixo da BR-277. A base fica na Rua Luiz Maltaca, 36, no CIC, em Curitiba, e as equipes atendem Campo Largo na rota da Região Metropolitana.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. No local, o encanador localiza o problema — com caça-vazamentos por geofone quando o vazamento é oculto — explica o reparo e informa o valor antes de começar.',
    ],
    image: 'https://adpservicos.app.br/images/encanador-em-campo-largo-adp.jpg',
    imageAlt: 'Encanador da ADP localizando vazamento oculto com geofone e fone de ouvido na parede externa de uma casa em Campo Largo, com a caixa de ferramentas ao lado',
    whatsappMessage: 'Olá! Preciso de um encanador aqui em Campo Largo. Podem me ajudar?',
    sections: [
      { heading: 'Vazamento oculto: caça-vazamentos com geofone, sem quebrar a casa inteira', paragraphs: [
        'Quando a conta de água sobe sem explicação ou aparece umidade na parede e no piso, o vazamento costuma estar dentro da parede ou sob o contrapiso. O caça-vazamentos da ADP localiza o ponto com geofone e testes por trechos, para abrir só onde está o problema — em casas, sobrados e apartamentos de Campo Largo.',
        'Localizado o ponto, o encanador faz o reparo no trecho afetado e testa a rede ao final. O laudo do serviço ajuda também em pedidos de revisão de conta junto à concessionária, quando o vazamento era oculto.',
      ]},
      { heading: 'Registro, torneira, chuveiro e flexível: os reparos do dia a dia', paragraphs: [
        'Registro geral que não veda, torneira que não fecha, chuveiro pingando, flexível estourado e sifão vazando estão entre os reparos mais pedidos na cidade. A viatura leva registros, flexíveis, sifões, torneiras e vedações usuais, para resolver a maioria dos casos no mesmo atendimento.',
        'Em apartamentos e condomínios do Jardim Guarany, do Itaqui e do Ouro Verde, o reparo em prumadas e colunas é combinado com o síndico ou zelador quando envolve área comum, com registro em ordem de serviço para o condomínio.',
      ]},
      { heading: 'Caixa d\u2019água, boia e rede de água fria e quente', paragraphs: [
        'Boia que não fecha e caixa d\u2019água transbordando, falta de pressão em um ponto da casa e rede antiga com vazamentos repetidos pedem revisão completa da instalação. A ADP troca boias e registros, repara trechos da rede e limpa e desinfeta caixas d\u2019água de casas, condomínios, comércio e empresas de Campo Largo.',
        'Nos bairros mais novos da cidade, com casas recém-entregues, a avaliação confere boias, registros e flexíveis da instalação original; nos imóveis mais antigos do Centro e dos bairros tradicionais, como Botiatuva e São Jerônimo, identifica os trechos comprometidos para o morador decidir entre o reparo pontual e a troca programada da tubulação — sempre com o valor informado antes de começar.',
      ]},
      { heading: 'Encanador para indústrias, empresas e condomínios: ordem de serviço e nota fiscal', paragraphs: [
        'Indústrias cerâmicas e de porcelanato, empresas e galpões do eixo da BR-277, comércios do Centro e condomínios de Campo Largo contam com atendimento programado e emergencial de encanador, com ordem de serviço e nota fiscal. Vazamento em área comum, coluna do prédio, rede de água de galpões, refeitórios e vestiários entram na mesma rota das equipes.',
        'A emergência hidráulica é atendida conforme a escala e a disponibilidade do dia, sem promessa de prazo fixo de chegada: se estourou um cano, feche o registro geral para parar a água, contenha o vazamento e chame no WhatsApp (41) 98517-1966, que a central confirma a disponibilidade e combina o atendimento.',
      ]},
      { heading: 'Valor do encanador em Campo Largo: informado antes de começar', paragraphs: [
        'O valor depende do reparo necessário, das peças e do ponto do vazamento. A ADP avalia, explica o que será feito e informa o valor antes de iniciar — o cliente aprova sabendo o que vai pagar.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A conta de água disparou em Campo Largo. Pode ser vazamento oculto?', a: 'Pode. Hidrômetro girando com tudo fechado e umidade nova na parede ou no piso são sinais clássicos. O caça-vazamentos com geofone localiza o ponto sem quebrar a casa inteira. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Vocês trocam registro, boia de caixa d\u2019água e flexível?', a: 'Sim. Registro, boia, flexível, sifão, torneira e chuveiro estão entre os reparos mais comuns, e a viatura leva as peças usuais para resolver no mesmo atendimento.' },
      { q: 'Encanador atende indústrias, empresas e condomínios em Campo Largo?', a: 'Atende. Indústrias, empresas, galpões e condomínios contam com ordem de serviço e nota fiscal, e reparos em áreas comuns e colunas são combinados com o síndico ou a administração.' },
      { q: 'Quanto custa um encanador em Campo Largo?', a: 'Depende do reparo, das peças e do ponto do vazamento. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Estourou um cano em casa. O que eu faço até o encanador chegar?', a: 'Feche o registro geral para parar a água, contenha o vazamento com baldes e panos e chame no WhatsApp (41) 98517-1966. A central confirma a disponibilidade e combina o atendimento conforme a escala do dia.' },
    ],
  },
  desentupidoraQuatroBarras: {
    path: '/desentupidora-em-quatro-barras',
    title: 'Desentupidora em Quatro Barras | ADP Serviços',
    description: 'Desentupidora em Quatro Barras: esgoto, ralo, pia, vaso, caixa de gordura e fossa em casas, condomínios de chácaras, comércio e empresas do eixo da BR-116. WhatsApp (41) 98517-1966.',
    kicker: 'Desentupidora em Quatro Barras · Região Metropolitana de Curitiba',
    h1: 'Desentupidora em Quatro Barras: esgoto, gordura e fossa resolvidos com equipamento profissional',
    intro: [
      'Quatro Barras é a cidade dos condomínios de chácaras e das casas de alto padrão no eixo da Rodovia da Graciosa, entre a BR-116 e a Estrada da Graciosa, vizinha da Represa do Iraí e do Capivari, com bairros e áreas como Centro, Jardim Menino Deus, Borda do Campo, Palmitalzinho, Campininha, Ribeirão do Tigre, Monte Alegre, Santa Luzia, Jardim Patrícia e Itapira. Esgoto voltando, ralo lento, caixa de gordura transbordando e fossa cheia são chamados de todos os dias na cidade — e a ADP atende Quatro Barras a partir da base na Rua Luiz Maltaca, 36, no CIC, em Curitiba, com acesso rápido pela BR-116.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. A central combina o atendimento conforme a rota do dia; no local, o técnico identifica o ponto do entupimento, explica o serviço e informa o valor antes de começar — sem inventar preço nem prazo fixo de chegada.',
    ],
    image: 'https://adpservicos.app.br/images/desentupidora-em-quatro-barras-adp.jpg',
    imageAlt: 'Técnico da ADP desentupindo caixa de esgoto com máquina rotativa em rua residencial de condomínio de chácaras em Quatro Barras, com a viatura ao fundo',
    whatsappMessage: 'Olá! Preciso de uma desentupidora aqui em Quatro Barras. Podem me ajudar?',
    sections: [
      { heading: 'Casas e sobrados: esgoto, ralo e caixa de gordura nos bairros de Quatro Barras', paragraphs: [
        'Nos bairros residenciais de Quatro Barras — Centro, Jardim Menino Deus, Borda do Campo, Palmitalzinho, Campininha, Ribeirão do Tigre, Monte Alegre, Santa Luzia, Jardim Patrícia e Itapira — os entupimentos mais comuns são a caixa de gordura da cozinha saturada, o esgoto do quintal obstruído por raiz e o ralo do banheiro lento.',
        'A ADP desentope com máquina rotativa e, quando a rede pede, hidrojateamento de alta pressão, que limpa a parede do cano em vez de só furar a obstrução. Se o entupimento volta sempre no mesmo ponto, a vídeo inspeção mostra a causa dentro da tubulação — raiz, quebra ou desnível — para resolver de forma definitiva.',
      ]},
      { heading: 'Condomínios de chácaras e residenciais de alto padrão: rede coletiva e preventivo', paragraphs: [
        'Nos condomínios de chácaras e residenciais de alto padrão do eixo da Rodovia da Graciosa, as redes são longas, com caixas de passagem espalhadas pelo terreno e muita raiz de árvore por perto — combinação que pede diagnóstico com vídeo inspeção antes de sair quebrando calçada e jardim. A ADP identifica o trecho afetado, desentope com o equipamento adequado e, quando o problema é recorrente, propõe o plano preventivo de limpeza programada das redes e caixas para a administração do condomínio.',
        'O atendimento a condomínios sai com ordem de serviço e nota fiscal para a administração, e os horários são combinados para reduzir o incômodo aos moradores, inclusive em áreas comuns, portarias, salões de festa e casas de bombas.',
      ]},
      { heading: 'Comércio do Centro e empresas do eixo da BR-116: redes em escala', paragraphs: [
        'Restaurantes, lanchonetes, padarias e mercados do comércio do Centro de Quatro Barras não podem fechar as portas por causa de esgoto. A caixa de gordura comercial enche rápido e, quando transborda, o mau cheiro chega ao salão e a fiscalização pode autuar o estabelecimento. A ADP limpa e desentope caixas de gordura, ralos e redes de cozinhas comerciais com descarte adequado dos resíduos, em horário combinado — inclusive manutenção programada.',
        'As empresas e galpões do eixo da BR-116, no Contorno Leste e na Régis Bittencourt sentido São Paulo, trabalham com redes longas de esgoto, caixas de passagem, redes de águas pluviais, áreas de lavagem, refeitórios e vestiários, onde o entupimento costuma ser em escala maior. A ADP trabalha com hidrojateamento de alta pressão, vídeo inspeção para mapear a rede e limpeza programada de caixas, com ordem de serviço e nota fiscal.',
      ]},
      { heading: 'Limpeza de fossa em chácaras, sítios e áreas rurais de Quatro Barras', paragraphs: [
        'Nas chácaras, sítios e casas das áreas rurais e dos condomínios afastados de Quatro Barras, no entorno da Represa do Iraí e do Capivari, onde nem sempre chega a rede pública de esgoto, a limpeza de fossa com caminhão auto-vácuo mantém o sistema funcionando: aspiração completa do lodo e das crostas, com descarte em local licenciado.',
        'Ao chamar, informe se o caminhão consegue chegar perto da fossa ou se a mangueira precisa atravessar o terreno, para a equipe já sair preparada da base.',
      ]},
      { heading: 'Valor do desentupimento em Quatro Barras: orçamento no local, antes de começar', paragraphs: [
        'O valor depende do ponto obstruído, da extensão da rede e do equipamento necessário — máquina rotativa, hidrojateamento ou vídeo inspeção. Por isso a ADP avalia no local e informa o orçamento antes de iniciar qualquer procedimento.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A ADP atende desentupimento em Quatro Barras todos os dias?', a: 'Sim. Quatro Barras faz parte da cobertura da ADP na Região Metropolitana, a partir da base no CIC, em Curitiba, com acesso rápido pela BR-116. Chame no WhatsApp (41) 98517-1966 e a central combina o atendimento conforme a rota do dia.' },
      { q: 'Vocês atendem condomínios de chácaras em Quatro Barras?', a: 'Sim. Atendemos condomínios de chácaras e residenciais de alto padrão do eixo da Rodovia da Graciosa com desentupimento, hidrojateamento, vídeo inspeção e limpeza programada de redes e caixas, com ordem de serviço e nota fiscal.' },
      { q: 'Fazem limpeza de fossa em chácaras e sítios de Quatro Barras?', a: 'Fazem. Atendemos chácaras, sítios e áreas afastadas, inclusive no entorno da Represa do Iraí e do Capivari, com caminhão auto-vácuo e descarte em local licenciado. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Quanto custa desentupir um esgoto em Quatro Barras?', a: 'Depende do ponto, da extensão da rede e do equipamento necessário. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Vocês desentopem redes de empresas e galpões do eixo da BR-116?', a: 'Sim. Atendemos redes de esgoto e águas pluviais de empresas e galpões do eixo da BR-116, no Contorno Leste e na Régis Bittencourt, com hidrojateamento em escala, vídeo inspeção e limpeza de caixas de passagem, com ordem de serviço e nota fiscal.' },
    ],
  },
  encanadorQuatroBarras: {
    path: '/encanador-em-quatro-barras',
    title: 'Encanador em Quatro Barras | ADP Serviços',
    description: 'Encanador em Quatro Barras: vazamento, registro, torneira, chuveiro, caixa d\u2019água e reparos hidráulicos em casas, condomínios de chácaras, comércio e empresas. WhatsApp (41) 98517-1966.',
    kicker: 'Encanador em Quatro Barras · Região Metropolitana de Curitiba',
    h1: 'Encanador em Quatro Barras: vazamento e reparo hidráulico sem quebra-quebra desnecessário',
    intro: [
      'Conta de água que disparou, parede úmida, registro que não fecha, torneira pingando a noite inteira e chuveiro vazando: em Quatro Barras, os chamados de encanador da ADP chegam de casas e sobrados do Centro, do Jardim Menino Deus, da Borda do Campo e do Palmitalzinho, dos condomínios de chácaras do eixo da Rodovia da Graciosa, do comércio do Centro e das empresas e galpões do eixo da BR-116. A base fica na Rua Luiz Maltaca, 36, no CIC, em Curitiba, e as equipes atendem Quatro Barras na rota da Região Metropolitana.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. No local, o encanador localiza o problema — com caça-vazamentos por geofone quando o vazamento é oculto — explica o reparo e informa o valor antes de começar.',
    ],
    image: 'https://adpservicos.app.br/images/encanador-em-quatro-barras-adp.jpg',
    imageAlt: 'Encanador da ADP reparando o sifão e as tubulações embaixo da pia da cozinha de uma casa em Quatro Barras, com a maleta de ferramentas aberta ao lado',
    whatsappMessage: 'Olá! Preciso de um encanador aqui em Quatro Barras. Podem me ajudar?',
    sections: [
      { heading: 'Vazamento oculto: caça-vazamentos com geofone, sem quebrar a casa inteira', paragraphs: [
        'Quando a conta de água sobe sem explicação ou aparece umidade na parede e no piso, o vazamento costuma estar dentro da parede ou sob o contrapiso. O caça-vazamentos da ADP localiza o ponto com geofone e testes por trechos, para abrir só onde está o problema — em casas, sobrados e casas de condomínio de Quatro Barras.',
        'Localizado o ponto, o encanador faz o reparo no trecho afetado e testa a rede ao final. O laudo do serviço ajuda também em pedidos de revisão de conta junto à concessionária, quando o vazamento era oculto.',
      ]},
      { heading: 'Registro, torneira, chuveiro e flexível: os reparos do dia a dia', paragraphs: [
        'Registro geral que não veda, torneira que não fecha, chuveiro pingando, flexível estourado e sifão vazando estão entre os reparos mais pedidos na cidade. A viatura leva registros, flexíveis, sifões, torneiras e vedações usuais, para resolver a maioria dos casos no mesmo atendimento.',
        'Em condomínios de chácaras e residenciais, o reparo em redes coletivas e casas de bombas é combinado com a administração quando envolve área comum, com registro em ordem de serviço para o condomínio.',
      ]},
      { heading: 'Caixa d\u2019água, boia e rede de água fria e quente', paragraphs: [
        'Boia que não fecha e caixa d\u2019água transbordando, falta de pressão em um ponto da casa e rede antiga com vazamentos repetidos pedem revisão completa da instalação. A ADP troca boias e registros, repara trechos da rede e limpa e desinfeta caixas d\u2019água de casas, condomínios, comércio e empresas de Quatro Barras.',
        'Nas chácaras e casas de fim de semana, que ficam dias fechadas, a avaliação confere boias, registros e flexíveis antes que um vazamento silencioso vire prejuízo; nos imóveis mais antigos do Centro e dos bairros tradicionais, identifica os trechos comprometidos para o morador decidir entre o reparo pontual e a troca programada da tubulação — sempre com o valor informado antes de começar.',
      ]},
      { heading: 'Encanador para empresas, galpões e condomínios: ordem de serviço e nota fiscal', paragraphs: [
        'Empresas e galpões do eixo da BR-116, comércios do Centro e condomínios de chácaras e residenciais de Quatro Barras contam com atendimento programado e emergencial de encanador, com ordem de serviço e nota fiscal. Vazamento em área comum, rede de água de galpões, refeitórios e vestiários entram na mesma rota das equipes.',
        'A emergência hidráulica é atendida conforme a escala e a disponibilidade do dia, sem promessa de prazo fixo de chegada: se estourou um cano, feche o registro geral para parar a água, contenha o vazamento e chame no WhatsApp (41) 98517-1966, que a central confirma a disponibilidade e combina o atendimento.',
      ]},
      { heading: 'Valor do encanador em Quatro Barras: informado antes de começar', paragraphs: [
        'O valor depende do reparo necessário, das peças e do ponto do vazamento. A ADP avalia, explica o que será feito e informa o valor antes de iniciar — o cliente aprova sabendo o que vai pagar.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A conta de água disparou em Quatro Barras. Pode ser vazamento oculto?', a: 'Pode. Hidrômetro girando com tudo fechado e umidade nova na parede ou no piso são sinais clássicos. O caça-vazamentos com geofone localiza o ponto sem quebrar a casa inteira. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Vocês trocam registro, boia de caixa d\u2019água e flexível?', a: 'Sim. Registro, boia, flexível, sifão, torneira e chuveiro estão entre os reparos mais comuns, e a viatura leva as peças usuais para resolver no mesmo atendimento.' },
      { q: 'Encanador atende empresas, galpões e condomínios em Quatro Barras?', a: 'Atende. Empresas, galpões, comércios e condomínios contam com ordem de serviço e nota fiscal, e reparos em áreas comuns e casas de bombas são combinados com a administração.' },
      { q: 'Quanto custa um encanador em Quatro Barras?', a: 'Depende do reparo, das peças e do ponto do vazamento. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Estourou um cano em casa. O que eu faço até o encanador chegar?', a: 'Feche o registro geral para parar a água, contenha o vazamento com baldes e panos e chame no WhatsApp (41) 98517-1966. A central confirma a disponibilidade e combina o atendimento conforme a escala do dia.' },
    ],
  },
  desentupidoraPiraquara: {
    path: '/desentupidora-em-piraquara',
    title: 'Desentupidora em Piraquara | ADP Serviços',
    description: 'Desentupidora em Piraquara: esgoto, ralo, pia, vaso, caixa de gordura e fossa em casas, condomínios, chácaras, comércio e empresas do eixo da Rodovia João Leopoldo Jacomel. WhatsApp (41) 98517-1966.',
    kicker: 'Desentupidora em Piraquara · Região Metropolitana de Curitiba',
    h1: 'Desentupidora em Piraquara: esgoto, gordura e fossa resolvidos com equipamento profissional',
    intro: [
      'Piraquara é a cidade dos mananciais da Região Metropolitana, com as Represas Piraquara I e II e os Mananciais da Serra protegendo a água que abastece Curitiba e região, bairros como Centro, Jardim Tarumã, Guarituba, Araçatuba, Jardim dos Estados, Vila Macedo, São Cristóvão, Jardim Bela Vista, Jardim Primavera, Jardim Santa Clara, Laranjeiras, Planta Deodoro, Jardim Esmeralda e Jardim Olinda, além de condomínios, chácaras e sítios nas áreas mais afastadas. Esgoto voltando, ralo lento, caixa de gordura transbordando e fossa cheia são chamados de todos os dias na cidade — e a ADP atende Piraquara a partir da base na Rua Luiz Maltaca, 36, no CIC, em Curitiba, com acesso rápido pela Rodovia João Leopoldo Jacomel, passando por Pinhais.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. A central combina o atendimento conforme a rota do dia; no local, o técnico identifica o ponto do entupimento, explica o serviço e informa o valor antes de começar — sem inventar preço nem prazo fixo de chegada.',
    ],
    image: 'https://adpservicos.app.br/images/desentupidora-em-piraquara-adp.jpg',
    imageAlt: 'Técnico da ADP desentupindo caixa de esgoto com máquina rotativa em rua residencial de Piraquara, com a viatura ao fundo e a represa ao longe',
    whatsappMessage: 'Olá! Preciso de uma desentupidora aqui em Piraquara. Podem me ajudar?',
    sections: [
      { heading: 'Casas e sobrados: esgoto, ralo e caixa de gordura nos bairros de Piraquara', paragraphs: [
        'Nos bairros residenciais de Piraquara — Centro, Jardim Tarumã, Guarituba, Araçatuba, Jardim dos Estados, Vila Macedo, São Cristóvão, Jardim Bela Vista, Jardim Primavera, Jardim Santa Clara, Laranjeiras, Planta Deodoro, Jardim Esmeralda e Jardim Olinda — os entupimentos mais comuns são a caixa de gordura da cozinha saturada, o esgoto do quintal obstruído por raiz e o ralo do banheiro lento.',
        'A ADP desentope com máquina rotativa e, quando a rede pede, hidrojateamento de alta pressão, que limpa a parede do cano em vez de só furar a obstrução. Se o entupimento volta sempre no mesmo ponto, a vídeo inspeção mostra a causa dentro da tubulação — raiz, quebra ou desnível — para resolver de forma definitiva.',
      ]},
      { heading: 'Condomínios e chácaras: rede coletiva, áreas comuns e preventivo', paragraphs: [
        'Nos condomínios de Piraquara e nas chácaras e sítios das áreas afastadas, as redes costumam ser longas, com caixas de passagem espalhadas pelo terreno e muita raiz de árvore por perto — combinação que pede diagnóstico com vídeo inspeção antes de sair quebrando calçada e jardim. A ADP identifica o trecho afetado, desentope com o equipamento adequado e, quando o problema é recorrente, propõe o plano preventivo de limpeza programada das redes e caixas para a administração do condomínio.',
        'O atendimento a condomínios sai com ordem de serviço e nota fiscal para a administração, e os horários são combinados para reduzir o incômodo aos moradores, inclusive em áreas comuns, portarias, salões de festa e casas de bombas.',
      ]},
      { heading: 'Comércio do Centro e empresas do eixo da Rodovia João Leopoldo Jacomel: redes em escala', paragraphs: [
        'Restaurantes, lanchonetes, padarias e mercados do comércio do Centro de Piraquara não podem fechar as portas por causa de esgoto. A caixa de gordura comercial enche rápido e, quando transborda, o mau cheiro chega ao salão e a fiscalização pode autuar o estabelecimento. A ADP limpa e desentope caixas de gordura, ralos e redes de cozinhas comerciais com descarte adequado dos resíduos, em horário combinado — inclusive manutenção programada.',
        'As empresas e galpões locais, no eixo da Rodovia João Leopoldo Jacomel, que liga Piraquara a Pinhais e Curitiba, trabalham com redes longas de esgoto, caixas de passagem, redes de águas pluviais, áreas de lavagem, refeitórios e vestiários, onde o entupimento costuma ser em escala maior. A ADP trabalha com hidrojateamento de alta pressão, vídeo inspeção para mapear a rede e limpeza programada de caixas, com ordem de serviço e nota fiscal.',
      ]},
      { heading: 'Limpeza de fossa em áreas afastadas, chácaras e área de mananciais de Piraquara', paragraphs: [
        'Nas chácaras, sítios e casas das áreas afastadas de Piraquara, na área de mananciais das Represas Piraquara I e II e dos Mananciais da Serra, onde nem sempre chega a rede pública de esgoto, a limpeza de fossa com caminhão auto-vácuo mantém o sistema funcionando: aspiração completa do lodo e das crostas, com descarte em local licenciado — cuidado redobrado numa região que protege a água de toda a Região Metropolitana.',
        'Ao chamar, informe se o caminhão consegue chegar perto da fossa ou se a mangueira precisa atravessar o terreno, para a equipe já sair preparada da base.',
      ]},
      { heading: 'Valor do desentupimento em Piraquara: orçamento no local, antes de começar', paragraphs: [
        'O valor depende do ponto obstruído, da extensão da rede e do equipamento necessário — máquina rotativa, hidrojateamento ou vídeo inspeção. Por isso a ADP avalia no local e informa o orçamento antes de iniciar qualquer procedimento.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A ADP atende desentupimento em Piraquara todos os dias?', a: 'Sim. Piraquara faz parte da cobertura da ADP na Região Metropolitana, a partir da base no CIC, em Curitiba, com acesso pela Rodovia João Leopoldo Jacomel, passando por Pinhais. Chame no WhatsApp (41) 98517-1966 e a central combina o atendimento conforme a rota do dia.' },
      { q: 'Vocês atendem condomínios e chácaras em Piraquara?', a: 'Sim. Atendemos condomínios, chácaras e sítios de Piraquara com desentupimento, hidrojateamento, vídeo inspeção e limpeza programada de redes e caixas, com ordem de serviço e nota fiscal.' },
      { q: 'Fazem limpeza de fossa em áreas afastadas de Piraquara?', a: 'Fazem. Atendemos chácaras, sítios e áreas afastadas, inclusive na área de mananciais das Represas Piraquara I e II, com caminhão auto-vácuo e descarte em local licenciado. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Quanto custa desentupir um esgoto em Piraquara?', a: 'Depende do ponto, da extensão da rede e do equipamento necessário. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Vocês desentopem redes de empresas e galpões em Piraquara?', a: 'Sim. Atendemos redes de esgoto e águas pluviais de empresas e galpões locais e do eixo da Rodovia João Leopoldo Jacomel, com hidrojateamento em escala, vídeo inspeção e limpeza de caixas de passagem, com ordem de serviço e nota fiscal.' },
    ],
  },
  encanadorPiraquara: {
    path: '/encanador-em-piraquara',
    title: 'Encanador em Piraquara | ADP Serviços',
    description: 'Encanador em Piraquara: vazamento, registro, torneira, chuveiro, caixa d\u2019água e reparos hidráulicos em casas, condomínios, chácaras, comércio e empresas. WhatsApp (41) 98517-1966.',
    kicker: 'Encanador em Piraquara · Região Metropolitana de Curitiba',
    h1: 'Encanador em Piraquara: vazamento e reparo hidráulico sem quebra-quebra desnecessário',
    intro: [
      'Conta de água que disparou, parede úmida, registro que não fecha, torneira pingando a noite inteira e chuveiro vazando: em Piraquara, os chamados de encanador da ADP chegam de casas e sobrados do Centro, do Jardim Tarumã, do Guarituba, do Araçatuba e da Vila Macedo, dos condomínios e chácaras da cidade, do comércio do Centro e das empresas e galpões locais do eixo da Rodovia João Leopoldo Jacomel. A base fica na Rua Luiz Maltaca, 36, no CIC, em Curitiba, e as equipes atendem Piraquara na rota da Região Metropolitana.',
      'Chame no WhatsApp (41) 98517-1966 ou ligue para (41) 3345-1194 e conte o que está acontecendo. No local, o encanador localiza o problema — com caça-vazamentos por geofone quando o vazamento é oculto — explica o reparo e informa o valor antes de começar.',
    ],
    image: 'https://adpservicos.app.br/images/encanador-em-piraquara-adp.jpg',
    imageAlt: 'Encanador da ADP localizando vazamento oculto com geofone e fone de ouvido na parede externa de uma casa em Piraquara, com a caixa de ferramentas ao lado',
    whatsappMessage: 'Olá! Preciso de um encanador aqui em Piraquara. Podem me ajudar?',
    sections: [
      { heading: 'Vazamento oculto: caça-vazamentos com geofone, sem quebrar a casa inteira', paragraphs: [
        'Quando a conta de água sobe sem explicação ou aparece umidade na parede e no piso, o vazamento costuma estar dentro da parede ou sob o contrapiso. O caça-vazamentos da ADP localiza o ponto com geofone e testes por trechos, para abrir só onde está o problema — em casas, sobrados e casas de condomínio de Piraquara.',
        'Localizado o ponto, o encanador faz o reparo no trecho afetado e testa a rede ao final. O laudo do serviço ajuda também em pedidos de revisão de conta junto à concessionária, quando o vazamento era oculto.',
      ]},
      { heading: 'Registro, torneira, chuveiro e flexível: os reparos do dia a dia', paragraphs: [
        'Registro geral que não veda, torneira que não fecha, chuveiro pingando, flexível estourado e sifão vazando estão entre os reparos mais pedidos na cidade. A viatura leva registros, flexíveis, sifões, torneiras e vedações usuais, para resolver a maioria dos casos no mesmo atendimento.',
        'Em condomínios e chácaras, o reparo em redes coletivas e casas de bombas é combinado com a administração quando envolve área comum, com registro em ordem de serviço para o condomínio.',
      ]},
      { heading: 'Caixa d\u2019água, boia e rede de água fria e quente', paragraphs: [
        'Boia que não fecha e caixa d\u2019água transbordando, falta de pressão em um ponto da casa e rede antiga com vazamentos repetidos pedem revisão completa da instalação. A ADP troca boias e registros, repara trechos da rede e limpa e desinfeta caixas d\u2019água de casas, condomínios, comércio e empresas de Piraquara.',
        'Nas chácaras e casas de fim de semana, que ficam dias fechadas, a avaliação confere boias, registros e flexíveis antes que um vazamento silencioso vire prejuízo; nos imóveis mais antigos do Centro e dos bairros tradicionais, identifica os trechos comprometidos para o morador decidir entre o reparo pontual e a troca programada da tubulação — sempre com o valor informado antes de começar.',
      ]},
      { heading: 'Encanador para empresas, galpões e condomínios: ordem de serviço e nota fiscal', paragraphs: [
        'Empresas e galpões locais e do eixo da Rodovia João Leopoldo Jacomel, comércios do Centro e condomínios de Piraquara contam com atendimento programado e emergencial de encanador, com ordem de serviço e nota fiscal. Vazamento em área comum, rede de água de galpões, refeitórios e vestiários entram na mesma rota das equipes.',
        'A emergência hidráulica é atendida conforme a escala e a disponibilidade do dia, sem promessa de prazo fixo de chegada: se estourou um cano, feche o registro geral para parar a água, contenha o vazamento e chame no WhatsApp (41) 98517-1966, que a central confirma a disponibilidade e combina o atendimento.',
      ]},
      { heading: 'Valor do encanador em Piraquara: informado antes de começar', paragraphs: [
        'O valor depende do reparo necessário, das peças e do ponto do vazamento. A ADP avalia, explica o que será feito e informa o valor antes de iniciar — o cliente aprova sabendo o que vai pagar.',
        'A ADP está na Rua Luiz Maltaca, 36, no CIC, Curitiba–PR, com telefone (41) 3345-1194, WhatsApp (41) 98517-1966 e e-mail contato@adpservicos.app.br. Pagamento em PIX, cartão de crédito ou débito e dinheiro; empresas e condomínios podem solicitar nota fiscal e ordem de serviço.',
      ]},
    ],
    faqs: [
      { q: 'A conta de água disparou em Piraquara. Pode ser vazamento oculto?', a: 'Pode. Hidrômetro girando com tudo fechado e umidade nova na parede ou no piso são sinais clássicos. O caça-vazamentos com geofone localiza o ponto sem quebrar a casa inteira. Chame no WhatsApp (41) 98517-1966.' },
      { q: 'Vocês trocam registro, boia de caixa d\u2019água e flexível?', a: 'Sim. Registro, boia, flexível, sifão, torneira e chuveiro estão entre os reparos mais comuns, e a viatura leva as peças usuais para resolver no mesmo atendimento.' },
      { q: 'Encanador atende empresas, galpões e condomínios em Piraquara?', a: 'Atende. Empresas, galpões, comércios e condomínios contam com ordem de serviço e nota fiscal, e reparos em áreas comuns e casas de bombas são combinados com a administração.' },
      { q: 'Quanto custa um encanador em Piraquara?', a: 'Depende do reparo, das peças e do ponto do vazamento. O técnico avalia no local e informa o valor antes de começar.' },
      { q: 'Estourou um cano em casa. O que eu faço até o encanador chegar?', a: 'Feche o registro geral para parar a água, contenha o vazamento com baldes e panos e chame no WhatsApp (41) 98517-1966. A central confirma a disponibilidade e combina o atendimento conforme a escala do dia.' },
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

      <article className="bg-[#faf6ef] leading-relaxed text-slate-900">
        <div className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <nav aria-label="Caminho da página" className="mb-5 text-sm text-slate-700">
          <Link className="underline" to="/">Início</Link> / <span aria-current="page">{data.kicker}</span>
        </nav>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
        <p className="kicker font-bold uppercase tracking-wide text-red-700">{data.kicker}</p>
        <h1 className="mt-4 font-display text-[44px] font-extrabold uppercase leading-[0.95] text-slate-900 sm:text-6xl">{data.h1}</h1>
        {data.intro.map((p) => (
          <p key={p.slice(0, 40)} className="mb-4 text-lg text-slate-800">{p}</p>
        ))}

        <div className="my-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={whatsappLink(data.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[58px] items-center justify-center gap-3 rounded-lg bg-[#1f9d55] px-7 text-lg font-bold text-white shadow-[0_4px_0_#11663a] transition hover:bg-[#178246] active:translate-y-[2px] active:shadow-[0_2px_0_#11663a]"
          >
            <MessageCircle size={22} /> Chamar no WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a
            href={PHONE_LINK}
            className="inline-flex min-h-[58px] items-center justify-center gap-3 rounded-lg border-2 border-slate-900 bg-white px-7 text-lg font-bold text-slate-900 transition hover:bg-[#ffc629]"
          >
            <Phone size={22} /> Ligar {PHONE_DISPLAY}
          </a>
        </div>

          </div>
          <div className="lg:col-span-5">
        <figure className="relative overflow-hidden rounded-xl border-4 border-white bg-white shadow-[12px_12px_0_#c4161c]">
          <img className="block h-auto w-full" src={data.image} alt={data.imageAlt} width={1280} height={720} loading="eager" decoding="async" />
          <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-slate-900 px-4 py-3 text-sm font-semibold text-white">
            <img src={LOGO} alt="ADP Desentupidora" width={44} height={44} className="h-11 w-11 rounded-full bg-white object-contain p-1" loading="lazy" decoding="async" />
            <span>ADP Desentupidora · WhatsApp {WHATSAPP_DISPLAY} · {PHONE_DISPLAY}</span>
            <span className="inline-flex items-center gap-1"><MapPin size={16} /> {ADDRESS_LINE}</span>
          </figcaption>
        </figure>
          </div>
        </div>
        </div>
        <div className="faixa-obra h-3" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl">

        <ul className="my-7 grid gap-4 sm:grid-cols-3">
          <li className="rounded-xl border border-slate-200 bg-white p-5">
            <Clock className="mb-2 text-red-700" size={26} />
            <strong className="block">Previsão combinada no chamado</strong>
            Informe bairro e urgência e receba a previsão de chegada conforme a rota e a agenda.
          </li>
          <li className="rounded-xl border border-slate-200 bg-white p-5">
            <ShieldCheck className="mb-2 text-red-700" size={26} />
            <strong className="block">Valor antes de começar</strong>
            Avaliação no local e orçamento informado antes de qualquer procedimento.
          </li>
          <li className="rounded-xl border border-slate-200 bg-white p-5">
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
              <Link to={`/local/bairro/${b.slug}`} className="inline-block rounded-full border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-900 transition hover:border-red-700 hover:text-red-800">
                Desentupidora no {b.name}
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mb-4 mt-10 text-3xl font-bold">Atendimento na Região Metropolitana</h2>
        <ul className="flex flex-wrap gap-2">
          {CIDADES.map((c) => (
            <li key={c.slug}>
              <Link to={`/local/cidade/${c.slug}`} className="inline-block rounded-full border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-900 transition hover:border-red-700 hover:text-red-800">
                Desentupidora em {c.name}
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mb-4 mt-10 text-3xl font-bold">Perguntas frequentes</h2>
        <div className="space-y-4">
          {data.faqs.map((f) => (
            <section key={f.q} className="rounded-xl border border-slate-200 bg-white p-5">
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
          Veja também: <Link to="/desentupidora-perto-de-mim" className="font-bold text-red-800 underline underline-offset-2">Desentupidora perto de mim</Link> ·{' '}
          <Link to="/encanador-24h-curitiba" className="font-bold text-red-800 underline underline-offset-2">Encanador 24h em Curitiba</Link> ·{' '}
          <Link to="/quanto-custa-desentupidora-curitiba" className="font-bold text-red-800 underline underline-offset-2">Quanto custa uma desentupidora</Link> ·{' '}
          <Link to="/desentupidora-24-horas-curitiba" className="font-bold text-red-800 underline underline-offset-2">Desentupidora 24 horas</Link> ·{' '}
          <Link to="/encanador-perto-de-mim-curitiba" className="font-bold text-red-800 underline underline-offset-2">Encanador perto de mim</Link> ·{' '}
          <Link to="/encanadores-em-curitiba" className="font-bold text-red-800 underline underline-offset-2">Encanadores em Curitiba</Link> ·{' '}
          <Link to="/caca-vazamentos-em-curitiba" className="font-bold text-red-800 underline underline-offset-2">Caça-vazamentos em Curitiba</Link> ·{' '}
          <Link to="/limpeza-de-caixa-dagua-em-curitiba" className="font-bold text-red-800 underline underline-offset-2">Limpeza de caixa d’água em Curitiba</Link> ·{' '}
          <Link to="/mau-cheiro-de-esgoto-em-curitiba" className="font-bold text-red-800 underline underline-offset-2">Mau cheiro de esgoto em Curitiba</Link> ·{' '}
          <Link to="/limpeza-de-fossa-em-curitiba" className="font-bold text-red-800 underline underline-offset-2">Limpeza de fossa em Curitiba</Link> ·{' '}
          <Link to="/hidrojateamento-em-curitiba" className="font-bold text-red-800 underline underline-offset-2">Hidrojateamento em Curitiba</Link> ·{' '}
          <Link to="/vaso-sanitario-entupido-curitiba" className="font-bold text-red-800 underline underline-offset-2">Vaso sanitário entupido em Curitiba</Link> ·{' '}
          <Link to="/pia-entupida-curitiba" className="font-bold text-red-800 underline underline-offset-2">Pia entupida em Curitiba</Link> ·{' '}
          <Link to="/ralo-entupido-curitiba" className="font-bold text-red-800 underline underline-offset-2">Ralo entupido em Curitiba</Link> ·{' '}
          <Link to="/desentupimento-de-esgoto-em-curitiba" className="font-bold text-red-800 underline underline-offset-2">Desentupimento de esgoto em Curitiba</Link> ·{' '}
          <Link to="/video-inspecao-em-curitiba" className="font-bold text-red-800 underline underline-offset-2">Vídeo inspeção em Curitiba</Link> ·{' '}
          <Link to="/encanador-urgente-curitiba" className="font-bold text-red-800 underline underline-offset-2">Encanador urgente em Curitiba</Link> ·{' '}
          <Link to="/desentupidora-hoje-curitiba" className="font-bold text-red-800 underline underline-offset-2">Desentupidora hoje em Curitiba</Link> ·{' '}
          <Link to="/desentupidora-no-cic-curitiba" className="font-bold text-red-800 underline underline-offset-2">Desentupidora no CIC em Curitiba</Link> ·{' '}
          <Link to="/encanador-24-horas-curitiba" className="font-bold text-red-800 underline underline-offset-2">Encanador 24 horas em Curitiba</Link> ·{' '}
          <Link to="/desentupidora-em-sao-jose-dos-pinhais" className="font-bold text-red-800 underline underline-offset-2">Desentupidora em São José dos Pinhais</Link> ·{' '}
          <Link to="/encanador-em-sao-jose-dos-pinhais" className="font-bold text-red-800 underline underline-offset-2">Encanador em São José dos Pinhais</Link> ·{' '}
          <Link to="/desentupidora-em-pinhais" className="font-bold text-red-800 underline underline-offset-2">Desentupidora em Pinhais</Link> ·{' '}
          <Link to="/encanador-em-pinhais" className="font-bold text-red-800 underline underline-offset-2">Encanador em Pinhais</Link> ·{' '}
          <Link to="/desentupidora-em-colombo" className="font-bold text-red-800 underline underline-offset-2">Desentupidora em Colombo</Link> ·{' '}
          <Link to="/encanador-em-colombo" className="font-bold text-red-800 underline underline-offset-2">Encanador em Colombo</Link> ·{' '}
          <Link to="/desentupidora-em-araucaria" className="font-bold text-red-800 underline underline-offset-2">Desentupidora em Araucária</Link> ·{' '}
          <Link to="/encanador-em-araucaria" className="font-bold text-red-800 underline underline-offset-2">Encanador em Araucária</Link> ·{' '}
          <Link to="/desentupidora-em-fazenda-rio-grande" className="font-bold text-red-800 underline underline-offset-2">Desentupidora em Fazenda Rio Grande</Link> ·{' '}
          <Link to="/encanador-em-fazenda-rio-grande" className="font-bold text-red-800 underline underline-offset-2">Encanador em Fazenda Rio Grande</Link> ·{' '}
          <Link to="/desentupidora-em-campo-largo" className="font-bold text-red-800 underline underline-offset-2">Desentupidora em Campo Largo</Link> ·{' '}
          <Link to="/encanador-em-campo-largo" className="font-bold text-red-800 underline underline-offset-2">Encanador em Campo Largo</Link> ·{' '}
          <Link to="/desentupidora-em-quatro-barras" className="font-bold text-red-800 underline underline-offset-2">Desentupidora em Quatro Barras</Link> ·{' '}
          <Link to="/encanador-em-quatro-barras" className="font-bold text-red-800 underline underline-offset-2">Encanador em Quatro Barras</Link> ·{' '}
          <Link to="/desentupidora-em-piraquara" className="font-bold text-red-800 underline underline-offset-2">Desentupidora em Piraquara</Link> ·{' '}
          <Link to="/encanador-em-piraquara" className="font-bold text-red-800 underline underline-offset-2">Encanador em Piraquara</Link> ·{' '}
          <Link to="/vazamento-de-agua-em-curitiba" className="font-bold text-red-800 underline underline-offset-2">Vazamento de água em Curitiba</Link> ·{' '}
          <Link to="/desentupidora-em-condominio-curitiba" className="font-bold text-red-800 underline underline-offset-2">Desentupidora em condomínio em Curitiba</Link> ·{' '}
          <Link to="/limpeza-de-caixa-de-gordura-curitiba" className="font-bold text-red-800 underline underline-offset-2">Limpeza de caixa de gordura em Curitiba</Link> ·{' '}
          <Link to="/desentupidora-urgente-curitiba" className="font-bold text-red-800 underline underline-offset-2">Desentupidora urgente</Link> ·{' '}
          <Link to="/" className="font-bold text-red-800 underline underline-offset-2">Desentupidora em Curitiba</Link> ·{' '}
          <Link to="/como-funciona" className="font-bold text-red-800 underline underline-offset-2">Como funciona o atendimento</Link> ·{' '}
          <Link to="/duvidas" className="font-bold text-red-800 underline underline-offset-2">Dúvidas frequentes</Link>
        </p>
        </div>
        </div>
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

export function QuantoCustaDesentupidora() {
  return <HubPage data={HUBS.valor} />;
}

export function DesentupidoraUrgenteCuritiba() {
  return <HubPage data={HUBS.urgente} />;
}

export function Desentupidora24HorasCuritiba() {
  return <HubPage data={HUBS.desentupidora24h} />;
}

export function EncanadorPertoDeMimCuritiba() {
  return <HubPage data={HUBS.encanadorPerto} />;
}

export function EncanadoresCuritiba() {
  return <HubPage data={HUBS.encanadores} />;
}

export function CacaVazamentosCuritiba() {
  return <HubPage data={HUBS.cacaVazamentos} />;
}

export function LimpezaCaixaDaguaCuritiba() {
  return <HubPage data={HUBS.caixaDagua} />;
}

export function MauCheiroEsgotoCuritiba() {
  return <HubPage data={HUBS.mauCheiro} />;
}

export function LimpezaFossaCuritiba() {
  return <HubPage data={HUBS.limpezaFossa} />;
}

export function HidrojateamentoCuritiba() {
  return <HubPage data={HUBS.hidrojateamento} />;
}

export function VasoEntupidoCuritiba() {
  return <HubPage data={HUBS.vasoEntupido} />;
}

export function PiaEntupidaCuritiba() {
  return <HubPage data={HUBS.piaEntupida} />;
}

export function RaloEntupidoCuritiba() {
  return <HubPage data={HUBS.raloEntupido} />;
}

export function DesentupimentoEsgotoCuritiba() {
  return <HubPage data={HUBS.desentupimentoEsgoto} />;
}

export function VideoInspecaoCuritiba() {
  return <HubPage data={HUBS.videoInspecao} />;
}

export function EncanadorUrgenteCuritiba() {
  return <HubPage data={HUBS.encanadorUrgente} />;
}

export function DesentupidoraHojeCuritiba() {
  return <HubPage data={HUBS.desentupidoraHoje} />;
}

export function LimpezaCaixaGorduraCuritiba() {
  return <HubPage data={HUBS.limpezaCaixaGordura} />;
}

export function VazamentoAguaCuritiba() {
  return <HubPage data={HUBS.vazamentoAgua} />;
}

export function DesentupidoraCondominioCuritiba() {
  return <HubPage data={HUBS.desentupidoraCondominio} />;
}

export function DesentupidoraCicCuritiba() {
  return <HubPage data={HUBS.desentupidoraCic} />;
}

export function Encanador24HorasCuritiba() {
  return <HubPage data={HUBS.encanador24Horas} />;
}

export function DesentupidoraSjp() {
  return <HubPage data={HUBS.desentupidoraSjp} />;
}

export function EncanadorSjp() {
  return <HubPage data={HUBS.encanadorSjp} />;
}

export function DesentupidoraPinhais() {
  return <HubPage data={HUBS.desentupidoraPinhais} />;
}

export function EncanadorPinhais() {
  return <HubPage data={HUBS.encanadorPinhais} />;
}

export function DesentupidoraColombo() {
  return <HubPage data={HUBS.desentupidoraColombo} />;
}

export function EncanadorColombo() {
  return <HubPage data={HUBS.encanadorColombo} />;
}

export function DesentupidoraAraucaria() {
  return <HubPage data={HUBS.desentupidoraAraucaria} />;
}

export function EncanadorAraucaria() {
  return <HubPage data={HUBS.encanadorAraucaria} />;
}

export function DesentupidoraFazendaRioGrande() {
  return <HubPage data={HUBS.desentupidoraFazendaRioGrande} />;
}

export function EncanadorFazendaRioGrande() {
  return <HubPage data={HUBS.encanadorFazendaRioGrande} />;
}

export function DesentupidoraCampoLargo() {
  return <HubPage data={HUBS.desentupidoraCampoLargo} />;
}

export function EncanadorCampoLargo() {
  return <HubPage data={HUBS.encanadorCampoLargo} />;
}

export function DesentupidoraQuatroBarras() {
  return <HubPage data={HUBS.desentupidoraQuatroBarras} />;
}

export function EncanadorQuatroBarras() {
  return <HubPage data={HUBS.encanadorQuatroBarras} />;
}

export function DesentupidoraPiraquara() {
  return <HubPage data={HUBS.desentupidoraPiraquara} />;
}

export function EncanadorPiraquara() {
  return <HubPage data={HUBS.encanadorPiraquara} />;
}
