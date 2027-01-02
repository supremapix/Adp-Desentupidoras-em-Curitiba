import LocalAccessGuidance from '../components/LocalAccessGuidance';
import React, { useEffect, useState, useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  Phone, 
  MapPin, 
  Shield, 
  ChevronDown, 
  Building2, 
  Home as HomeIcon, 
  Factory, 
  Truck, 
  UtensilsCrossed,
  History,
  Clock, 
  HelpCircle,
  Wrench,
  AlertTriangle,
  MessageCircle
} from 'lucide-react';
import LeadForm from '../components/LeadForm';
import { 
  PHONE_DISPLAY, 
  PHONE_LINK, 
  WHATSAPP_LINK, 
  ALL_LOCATIONS, 
  COMPANY_ADDRESS, 
  COMPANY_NEIGHBORHOOD, 
  COMPANY_CITY, 
  COMPANY_STATE,
  SERVICES 
} from '../constants';
import { getConsolidation } from '../consolidations';
import EnhancedSEO from '../components/EnhancedSEO';
import VideoCTA from '../components/VideoCTA';
import NotFound from './NotFound';
import CityNeighborhoodsHub from '../components/CityNeighborhoodsHub';
import { findEncanadorLocation } from '../lib/encanadorContent';
import { buildDesentMateria } from '../lib/desentupidoraContent';
import DesentupidoraMateria from '../components/DesentupidoraMateria';
import { BlogCover, BLOG_IMAGES } from '../components/BlogCover';

const ClientRedirect: React.FC<{ to: string }> = ({ to }) => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.location.replace(to);
    }
  }, [to]);
  return null;
};

type LocalProfile = 
  | 'HEADQUARTERS_CIC'
  | 'VERTICAL_CONDO'
  | 'GASTRONOMIC_COMMERCIAL'
  | 'INDUSTRIAL_LOGISTIC'
  | 'HISTORICAL_OLD_PIPES'
  | 'SUBURBAN_RURAL_FOSSA'
  | 'METROPOLITAN_RMC'
  | 'METROPOLITAN_SCHEDULED'
  | 'SITIO_CERCADO'
  | 'BOQUEIRAO'
  | 'CAJURU'
  | 'PINHEIRINHO'
  | 'CAPAO_RASO'
  | 'XAXIM'
  | 'HAUER'
  | 'TATUQUARA'
  | 'CAMPO_DE_SANTANA'
  | 'UMBARA'
  | 'CAXIMBA'
  | 'GANCHINHO'
  | 'RESIDENTIAL_FAMILY_SOBRADOS';

const LocationPage: React.FC = () => {
  const { type, slug } = useParams<{ type: string; slug: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // 1. Verificar se a URL é uma página consolidada com destino canônico
  const consolidation = useMemo(() => {
    if (!type || !slug) return null;
    return getConsolidation(type, slug);
  }, [type, slug]);

  // 2. Localização válida
  const locationItem = useMemo(() => {
    if (!type || !slug) return null;
    return ALL_LOCATIONS.find(loc => loc.type === type && loc.slug === slug);
  }, [type, slug]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Se a URL estiver consolidada, entrega canonical para o destino e redireciona
  if (consolidation) {
    return (
      <div className="bg-gray-50 min-h-screen py-24 text-center px-4">
        <EnhancedSEO 
          title={`Redirecionando para ${consolidation.targetName} | ADP Desentupidora`}
          description={`Esta página foi consolidada com ${consolidation.targetName}. Você está sendo redirecionado.`}
          canonicalPath={consolidation.targetPath}
          noindex={true}
        />
        <div className="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-blue-50 text-adp-blue rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
            &rarr;
          </div>
          <h1 className="text-gray-900 mb-2 font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">Redirecionando...</h1>
          <p className="text-gray-600 text-sm mb-6">
            O conteúdo de atendimento desta região foi consolidado na página de <strong>{consolidation.targetName}</strong> ({consolidation.reason}).
          </p>
          <Link 
            to={consolidation.targetPath} 
            className="inline-block bg-adp-blue text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-blue-600 transition"
          >
            Acessar {consolidation.targetName}
          </Link>
          <ClientRedirect to={consolidation.targetPath} />
        </div>
      </div>
    );
  }

  // Se não existir nas localizações cadastradas
  if (!locationItem) {
    return <NotFound />;
  }

  const locationName = locationItem.name;
  const isCity = type === 'cidade';
  // Matéria local e vantagem do título (2026-12-20)
  const encLoc = slug ? findEncanadorLocation(slug) : undefined;
  const desentLoc = encLoc && encLoc.kind === (isCity ? 'cidade' : 'bairro') ? encLoc : undefined;
  const dm = desentLoc ? buildDesentMateria(desentLoc) : undefined;

  // 3. Determinação do Perfil Técnico e Arquitetônico Local
  const profile: LocalProfile = useMemo(() => {
    const slugLower = slug?.toLowerCase() || '';

    // Sede Oficial da Empresa
    if (slugLower === 'cic') return 'HEADQUARTERS_CIC';

    // Municípios Metropolitanos
    if (isCity) {
      if (['araucaria', 'fazenda-rio-grande', 'sao-jose-dos-pinhais', 'quatro-barras'].includes(slugLower)) {
        return 'INDUSTRIAL_LOGISTIC';
      }
      // Municípios reativados: atendimento programado, sem promessa de emergência
      if (['mandirituba', 'balsa-nova', 'rio-branco-do-sul', 'itaperucu', 'tijucas-do-sul'].includes(slugLower)) {
        return 'METROPOLITAN_SCHEDULED';
      }
      return 'METROPOLITAN_RMC';
    }

    // Regiões de Edifícios e Condomínios Verticais
    const verticalCondos = ['batel', 'bigorrilho', 'agua-verde', 'cabral', 'juveve', 'centro-civico', 'cristo-rei', 'mossungue', 'vila-izabel'];
    if (verticalCondos.includes(slugLower)) return 'VERTICAL_CONDO';

    // Polos Gastronômicos e Comerciais
    const gastronomic = ['santa-felicidade', 'merces', 'vista-alegre'];
    if (gastronomic.includes(slugLower)) return 'GASTRONOMIC_COMMERCIAL';

    // Regiões Centrais Históricas e Canos Centenários
    const historical = ['centro', 'sao-francisco', 'reboucas', 'prado-velho', 'alto-da-gloria', 'alto-da-xv'];
    if (historical.includes(slugLower)) return 'HISTORICAL_OLD_PIPES';

    // Regiões Semi-rurais / Fossa Séptica
    const septicFossa = ['lamenha-pequena', 'butiatuvinha', 'riviera', 'augusta', 'sao-miguel'];
    if (septicFossa.includes(slugLower)) return 'SUBURBAN_RURAL_FOSSA';

    // Bairros de maior conversão com perfil editorial próprio (leva 12)
    if (slugLower === 'sitio-cercado') return 'SITIO_CERCADO';
    if (slugLower === 'boqueirao') return 'BOQUEIRAO';
    if (slugLower === 'cajuru') return 'CAJURU';
    if (slugLower === 'pinheirinho') return 'PINHEIRINHO';
    if (slugLower === 'capao-raso') return 'CAPAO_RASO';
    if (slugLower === 'xaxim') return 'XAXIM';
    if (slugLower === 'hauer') return 'HAUER';
    if (slugLower === 'tatuquara') return 'TATUQUARA';
    if (slugLower === 'campo-de-santana') return 'CAMPO_DE_SANTANA';
    if (slugLower === 'umbara') return 'UMBARA';
    if (slugLower === 'caximba') return 'CAXIMBA';
    if (slugLower === 'ganchinho') return 'GANCHINHO';

    // Bairros Residenciais de Casas e Sobrados
    return 'RESIDENTIAL_FAMILY_SOBRADOS';
  }, [slug, isCity]);

  // 4. Conteúdo Editorial Especializado por Perfil
  const getEditorialData = () => {
    switch (profile) {
      case 'HEADQUARTERS_CIC':
        return {
          typeLabel: "Sede Operacional e Atendimento Imediato",
          subheadline: `Base operacional da ADP Desentupidora na Rua Luiz Maltaca, 36. Atendimento prioritário no CIC com hidrojateamento e maquinário mecânico.`,
          editorial: `A sede física e matriz operacional da ADP Desentupidora está instalada no bairro CIC (Cidade Industrial de Curitiba), na Rua Luiz Maltaca, 36. Essa localização estratégica permite atendimento prioritário com caminhões de hidrojateamento de alta pressão, bombas de auto-vácuo e equipes volantes que atendem prontamente empresas, plantas fabris na Avenida Juscelino Kubitschek de Oliveira e residências da região.`,
          highlight: `Base própria no CIC: despacho ágil de equipamentos para desentupimento de esgotos industriais, comerciais e residenciais.`,
          icon: <Factory className="text-adp-orange" size={32} />,
          faqs: [
            {
              q: "Por que o atendimento no CIC é mais ágil pela ADP?",
              a: "A base técnica da empresa está instalada no próprio bairro CIC, na Rua Luiz Maltaca, 36. Isso possibilita deslocamento imediato de caminhões combinados e viaturas de apoio para atendimento de residências e indústrias locais."
            },
            {
              q: "A ADP realiza desobstrução de tubulações industriais e caixas separadoras no CIC?",
              a: "Sim. Atendemos indústrias e galpões da CIC com caminhões de hidrojateamento de alta vazão e sucção auto-vácuo, efetuando a limpeza técnica de redes de efluentes, caixas de decantação e galerias pluviais."
            },
            {
              q: "Como solicitar uma avaliação técnica no bairro CIC?",
              a: "Basta entrar em contato pelo telefone (41) 3345-1194 ou WhatsApp. Por estarmos sediados no bairro, direcionamos os técnicos com prontidão para inspeção no local e apresentação de orçamento claro."
            }
          ]
        };

      case 'VERTICAL_CONDO':
        return {
          typeLabel: "Especialista em Condomínios e Prumadas Verticais",
          subheadline: `Desentupimento de colunas prediais, ramais de apartamentos e prumadas de esgoto em ${locationName}.`,
          editorial: `Em condomínios e edifícios verticais de ${locationName}, entupimentos em colunas de esgoto ou de águas servidas afetam múltiplos apartamentos simultaneamente. A ADP Desentupidora atua com máquinas desobstrutoras rotativas de cabos espirais flexíveis de precisão, que realizam a raspagem interna das paredes dos canos através das caixas sifonadas ou pontos de inspeção, sem necessidade de quebra de alvenaria e com baixo nível de ruído para os moradores.`,
          highlight: `Atendimento programado ou emergencial para condomínios residenciais e comerciais em ${locationName}, com emissão de laudo e nota fiscal.`,
          icon: <Building2 className="text-adp-blue" size={32} />,
          faqs: [
            {
              q: `Como é feito o desentupimento em edifícios de ${locationName} sem quebrar pisos ou paredes?`,
              a: `Utilizamos sondas rotativas mecânicas com cabos de aço flexíveis encapados. O equipamento é introduzido por ralos, caixas sifonadas ou visitas da prumada, triturando gordura e detritos diretamente no interior do cano sem danificar conexões prediais.`
            },
            {
              q: `A ADP emite laudo técnico e nota fiscal para condomínios em ${locationName}?`,
              a: `Sim. Emitimos nota fiscal detalhada e laudo descritivo do procedimento executado para prestação de contas junto a síndicos, conselhos fiscais e administradoras de condomínio.`
            },
            {
              q: `O que fazer em caso de refluxo de esgoto em apartamento em ${locationName}?`,
              a: `Recomenda-se fechar o registro local e avisar imediatamente o condomínio para suspender o uso de água nos pavimentos superiores da mesma prumada, contatando nossa equipe para desobstrução técnica da coluna coletora.`
            }
          ]
        };

      case 'GASTRONOMIC_COMMERCIAL':
        return {
          typeLabel: "Soluções para Redes Comerciais e Caixas de Gordura",
          subheadline: `Desobstrução de caixas de gordura, redes de esgoto e ramais de pias para restaurantes e comércios em ${locationName}.`,
          editorial: `Polo reconhecido por seus estabelecimentos gastronômicos e comerciais, ${locationName} apresenta alta demanda por manutenção preventiva em caixas de gordura e ramais de descarte de cozinha. O acúmulo contínuo de óleos vegetais saponificados reduz drasticamente o diâmetro das tubulações. A ADP executa hidrojateamento com bicos rotativos desincrustantes e aspiração técnica, restabelecendo a vazão sem paralisar as atividades comerciais.`,
          highlight: `Atendimento com horários programados para não interromper a operação de restaurantes e comércios em ${locationName}.`,
          icon: <UtensilsCrossed className="text-adp-orange" size={32} />,
          faqs: [
            {
              q: `Como é realizada a limpeza de caixas de gordura em estabelecimentos de ${locationName}?`,
              a: `Realizamos a remoção mecânica e aspiração dos resíduos sólidos e gordurosos acumulados, seguida da raspagem das tubulações afluentes e efluentes para prevenir transbordamentos e mau cheiro.`
            },
            {
              q: `O serviço pode ser executado fora do horário de atendimento ao público?`,
              a: `Sim. Para restaurantes e comércios em ${locationName}, disponibilizamos horários especiais de agendamento antes da abertura ou após o encerramento do expediente.`
            },
            {
              q: `Qual a frequência indicada para manutenção preventiva de caixas de gordura comerciais?`,
              a: `Recomenda-se a limpeza técnica a cada 30 a 60 dias para cozinhas comerciais de médio e grande porte, garantindo conformidade sanitária e evitando entupimentos súbitos.`
            }
          ]
        };

      case 'HISTORICAL_OLD_PIPES':
        return {
          typeLabel: "Tubulações Antigas e Diagnóstico Técnico Cuidadoso",
          subheadline: `Desentupimento técnico em imóveis tradicionais e canalizações antigas no bairro ${locationName}.`,
          editorial: `O bairro ${locationName} abriga construções tradicionais que frequentemente contam com tubulações originais de ferro fundido, cerâmica vitrificada ou PVC de espessuras antigas. Nessas redes, o uso indiscriminado de métodos agressivos pode provocar fraturas em conexões ressecadas. A ADP atua com sondas rotativas mecânicas de torque controlado e inspeção técnica prévia, desobstruindo com total segurança estrutural.`,
          highlight: `Diagnóstico cuidadoso para redes antigas de esgoto e águas pluviais em ${locationName}.`,
          icon: <History className="text-adp-blue" size={32} />,
          faqs: [
            {
              q: `É seguro realizar desentupimento em canos antigos de ferro fundido ou manilhas em ${locationName}?`,
              a: `Sim. Nossos operadores utilizam ponteiras especiais e regulam a velocidade das sondas rotativas para evitar impactos que possam comprometer conexões ou tubulações antigas.`
            },
            {
              q: `Como a ADP remove raízes que invadem encanamentos em ${locationName}?`,
              a: `Em bairros arborizados como ${locationName}, as raízes entram pelas juntas das manilhas. Aplicamos ponteiras cortadoras rotativas de aço que trituram as raízes internamente, devolvendo o escoamento normal.`
            },
            {
              q: `Por que não utilizar produtos químicos cáusticos em canos antigos?`,
              a: `Produtos à base de soda cáustica geram reações térmicas que podem corroer ferro fundido, ressecar plásticos e empedrar a gordura na tubulação. A desobstrução mecânica profissional é o método seguro.`
            }
          ]
        };

      case 'INDUSTRIAL_LOGISTIC':
        return {
          typeLabel: "Hidrojateamento de Alta Pressão e Galerias Industriais",
          subheadline: `Desentupimento e limpeza técnica de redes coletoras industriais, caixas de decantação e galerias em ${locationName}.`,
          editorial: `Com galpões logísticos e plantas industriais expressivas em ${locationName}, a manutenção de redes coletoras de efluentes e águas pluviais de grande diâmetro (150 mm a 400 mm+) requer equipamentos robustos. A ADP Desentupidora opera com caminhões de hidrojateamento de alta pressão e bombas auto-vácuo, realizando a desincrustação de resíduos pesados, areia e efluentes industriais com rapidez.`,
          highlight: `Equipamentos combinados de alta capacidade para galpões, fábricas e pátios logísticos em ${locationName}.`,
          icon: <Factory className="text-adp-orange" size={32} />,
          faqs: [
            {
              q: `Quais equipamentos são empregados em redes industriais em ${locationName}?`,
              a: `Empregamos caminhões de hidrojateamento pressurizado com torpedos de arrasto para galerias de grande vazão, além de caminhões auto-vácuo para esgotamento de caixas separadoras e de decantação.`
            },
            {
              q: `A ADP realiza contratos ou agendamentos periódicos para indústrias em ${locationName}?`,
              a: `Sim. Atendemos indústrias e condomínios logísticos com vistorias programadas preventivas para manter canalizações desobstruídas antes do período de chuvas intensas.`
            },
            {
              q: `Como é feita a limpeza de galerias de águas pluviais obstruídas por terra e brita?`,
              a: `A pressão controlada da água pulverizada pelo bico torpedo desagrega o sedimento compactado e o empurra até a caixa de visita mais próxima, onde os resíduos são aspirados.`
            }
          ]
        };

      case 'SUBURBAN_RURAL_FOSSA':
        return {
          typeLabel: "Limpa Fossa e Desobstrução Residencial",
          subheadline: `Esgotamento técnico de fossas sépticas, sumidouros e desentupimento de redes em ${locationName}.`,
          editorial: `Em áreas com menor adensamento e presença de chácaras ou residências que utilizam sistemas individuais de tratamento de esgoto em ${locationName}, a limpeza periódica de fossas sépticas e caixas de decantação é fundamental para evitar transbordamento e contaminação do solo. A ADP Desentupidora atende a região com caminhões auto-vácuo equipados com mangotes de longo alcance para sucção completa de lodo e efluentes.`,
          highlight: `Caminhão auto-vácuo para esgotamento e transporte técnico de fossas sépticas em ${locationName}.`,
          icon: <Truck className="text-adp-green" size={32} />,
          faqs: [
            {
              q: `Como funciona o serviço de limpa fossa em ${locationName}?`,
              a: `O caminhão auto-vácuo conecta mangotes à tampa de inspeção da fossa, aspirando todo o lodo do fundo e as crostas superficiais, restabelecendo a capacidade de absorção do sumidouro.`
            },
            {
              q: `Com que frequência se deve esgotar uma fossa séptica em ${locationName}?`,
              a: `A recomendação geral é realizar a limpeza a cada 1 a 3 anos, dependendo do volume do reservatório e do número de habitantes no imóvel.`
            },
            {
              q: `Para onde são levados os dejetos recolhidos da fossa?`,
              a: `Os efluentes coletados são encaminhados a estações regulamentadas de tratamento de efluentes, com descarte ecológico certificado.`
            }
          ]
        };

      case 'METROPOLITAN_RMC':
        return {
          typeLabel: "Atendimento Volante na Região Metropolitana",
          subheadline: `Serviços especializados de desentupidora, caça vazamentos e hidrojateamento no município de ${locationName}.`,
          editorial: `A partir de sua sede em Curitiba, a ADP Desentupidora atende o município de ${locationName} com equipes técnicas volantes preparadas para solucionar entupimentos em residências, condomínios e empresas. As viaturas contam com maquinário mecânico rotativo e suporte de caminhões combinados para esgotamento e desobstrução profunda, com deslocamento planejado pelas principais rodovias de ligação.`,
          highlight: `Atendimento técnico programado e emergencial para o município de ${locationName}.`,
          icon: <Truck className="text-adp-blue" size={32} />,
          faqs: [
            {
              q: `Como funciona o atendimento da ADP no município de ${locationName}?`,
              a: `Você entra em contato informando o endereço em ${locationName} e o sintoma da obstrução. Nossa central agenda o deslocamento da equipe técnica volante mais próxima para diagnóstico presencial.`
            },
            {
              q: `Há cobrança de valores ocultos para deslocamento até ${locationName}?`,
              a: `Não. Toda a condição de atendimento e valores são informados de forma transparente antes do início de qualquer serviço pelo técnico no local.`
            },
            {
              q: `Quais serviços da ADP estão disponíveis em ${locationName}?`,
              a: `Todos os serviços: desentupimento de esgotos, pias, ralos, vasos sanitários, caça vazamentos eletrônico com geofone, hidrojateamento e limpeza técnica de fossas.`
            }
          ]
        };

      case 'METROPOLITAN_SCHEDULED':
        return {
          typeLabel: "Atendimento Programado na Região Metropolitana",
          subheadline: `Desentupimento, caça-vazamento e limpeza de fossa no município de ${locationName}, com visita agendada.`,
          editorial: `${locationName} faz parte da área de cobertura da ADP. As equipes saem da base no CIC, em Curitiba, e por causa da distância o atendimento é programado: você descreve o problema, combinamos data e horário conforme a rota, e o técnico avalia no local antes de passar o valor. Não temos filial no município.`,
          highlight: `Atendimento agendado em ${locationName}. Disponibilidade e condições de deslocamento são confirmadas no contato.`,
          icon: <Truck className="text-adp-blue" size={32} />,
          faqs: [
            {
              q: `A ADP atende em ${locationName}?`,
              a: `Sim, ${locationName} está na área de cobertura. O atendimento é agendado: data, horário e condições de deslocamento são confirmados no contato, conforme a rota do dia.`
            },
            {
              q: `Existe atendimento de emergência em ${locationName}?`,
              a: `Não prometemos prazo de chegada para ${locationName}. Entre em contato e informe a urgência; verificamos a agenda e a rota disponíveis naquele dia.`
            },
            {
              q: `O que devo informar para agendar em ${locationName}?`,
              a: `Endereço completo com ponto de referência (ou a localização pelo WhatsApp), o tipo de imóvel, onde está o problema, se o imóvel usa fossa ou rede de esgoto e como é o acesso para o veículo.`
            },
            {
              q: `Como é definido o valor do serviço?`,
              a: `O técnico avalia no local e informa o valor antes de começar. O serviço só é executado depois da sua aprovação.`
            }
          ]
        };
      case 'SITIO_CERCADO':
        return {
          typeLabel: "Desentupidora no Sítio Cercado — Conjuntos, Sobrados e Comércio",
          subheadline: `Desentupimento de esgoto, pia, ralo e vaso sanitário no Sítio Cercado, com base próxima no CIC e orçamento informado antes de começar.`,
          editorial: `O Sítio Cercado é um dos bairros mais populosos da zona sul de Curitiba, formado por grandes conjuntos habitacionais, sobrados e um comércio forte ao longo da Rua São José dos Pinhais e da Rua Isaac Ferreira da Cruz. Nesse perfil de imóvel, os entupimentos mais comuns são a caixa de inspeção do quintal que volta água, a rede de esgoto dos conjuntos sobrecarregada por gordura e o ralo do banheiro obstruído por cabelos. A ADP sai da base no CIC — bairro vizinho — com máquina rotativa de cabos, hidrojateamento e vídeo inspeção, avalia no local e só começa o serviço depois que você aprova o valor.`,
          highlight: `Base no CIC, ao lado do Sítio Cercado: rota curta para conjuntos habitacionais, sobrados e comércios do bairro.`,
          icon: <HomeIcon className="text-adp-blue" size={32} />,
          faqs: [
            {
              q: "A ADP atende conjuntos habitacionais no Sítio Cercado?",
              a: "Sim. Atendemos casas e sobrados dos conjuntos do Sítio Cercado, além de comércios da Rua São José dos Pinhais e da Rua Isaac Ferreira da Cruz, com desentupimento de esgoto, pia, ralo e vaso e limpeza de caixa de gordura."
            },
            {
              q: "A caixa de inspeção do meu quintal no Sítio Cercado está voltando água. O que pode ser?",
              a: "Geralmente é obstrução na rede principal entre a caixa e a rua — gordura endurecida, raízes ou acúmulo de detritos. A equipe abre a caixa, localiza o bloqueio com a máquina rotativa e, se precisar, confirma com vídeo inspeção antes de indicar qualquer troca de tubulação."
            },
            {
              q: "Quanto custa uma desentupidora no Sítio Cercado?",
              a: "Depende do ponto entupido e de onde está a obstrução. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação, sem preço inventado por telefone."
            },
            {
              q: "Vocês atendem urgência no Sítio Cercado à noite e no fim de semana?",
              a: "Emergências como vaso transbordando e retorno de esgoto são tratadas conforme a escala e a disponibilidade do dia. Chame no WhatsApp (41) 98517-1966, informe a rua e o que está acontecendo, e a central confirma o atendimento disponível."
            }
          ]
        };

      case 'BOQUEIRAO':
        return {
          typeLabel: "Desentupidora no Boqueirão — Casas, Condomínios e Eixo Comercial",
          subheadline: `Desentupimento e encanador no Boqueirão: esgoto, caixa de gordura e redes de cozinhas comerciais, com orçamento antes de começar.`,
          editorial: `O Boqueirão mistura ruas residenciais de casas e sobrados, condomínios e um eixo comercial movimentado ao longo da Avenida Marechal Floriano Peixoto, na região do Terminal do Boqueirão. É um perfil que gera dois tipos de chamado: o residencial clássico — pia de cozinha com gordura, ralo lento e vaso entupido — e o comercial, com caixa de gordura de restaurantes e lanchonetes saturando e voltando mau cheiro. A ADP atende o Boqueirão a partir da base no CIC com máquina rotativa, hidrojateamento para redes com gordura incrustada e caminhão de apoio quando o caso pede, sempre com avaliação no local e valor informado antes do início.`,
          highlight: `Atendimento residencial e comercial no Boqueirão, inclusive limpeza programada de caixa de gordura para restaurantes e lanchonetes.`,
          icon: <UtensilsCrossed className="text-adp-orange" size={32} />,
          faqs: [
            {
              q: "Vocês fazem limpeza de caixa de gordura de restaurante no Boqueirão?",
              a: "Sim. Retiramos a gordura acumulada, lavamos a caixa, conferimos o ramal de saída e testamos o escoamento. Restaurantes e lanchonetes do eixo da Marechal Floriano podem combinar limpeza programada recorrente, com ordem de serviço e nota fiscal."
            },
            {
              q: "Moro perto do Terminal do Boqueirão e o esgoto da minha casa está lento. Pode ser a rede principal?",
              a: "Se pia, ralo e vaso estão lentos ao mesmo tempo, a suspeita é obstrução na rede principal ou na caixa de inspeção. A equipe avalia no local, desobstrui com máquina rotativa ou hidrojateamento e só indica obra se houver dano confirmado, por exemplo por vídeo inspeção."
            },
            {
              q: "Quanto custa uma desentupidora no Boqueirão?",
              a: "Depende do ponto entupido, de onde está a obstrução e de serviços complementares. O técnico avalia no local e informa o valor antes de começar — nada de preço fechado por telefone sem ver o problema."
            },
            {
              q: "A ADP atende condomínios no Boqueirão?",
              a: "Sim, casas, sobrados e condomínios residenciais e comerciais, com desentupimento de prumadas e caixas coletivas, laudo descritivo e nota fiscal para a prestação de contas do síndico."
            }
          ]
        };

      case 'CAJURU':
        return {
          typeLabel: "Desentupidora no Cajuru — Zona Leste, Redes Antigas e Conjuntos",
          subheadline: `Desentupimento de esgoto, caça-vazamentos e vídeo inspeção no Cajuru, com diagnóstico cuidadoso para redes antigas e orçamento antes de começar.`,
          editorial: `O Cajuru, na zona leste de Curitiba, reúne conjuntos habitacionais, casas antigas da Vila Oficinas e ruas residenciais ao longo da Avenida Presidente Affonso Camargo, fazendo divisa com o Jardim das Américas e o Capão da Imbuia. Parte das redes do bairro é antiga, com manilhas e conexões que sofrem com invasão de raízes e acúmulo de décadas de gordura — por isso o chamado típico no Cajuru é o esgoto que volta sempre no mesmo ponto. A ADP trata esse perfil com diagnóstico antes da força: máquina rotativa de torque controlado, vídeo inspeção para localizar raiz, ruptura ou desnível e hidrojateamento quando a rede suporta, tudo avaliado no local com o valor informado antes de começar.`,
          highlight: `Especialidade no Cajuru: entupimento recorrente investigado com vídeo inspeção, sem quebrar piso por tentativa.`,
          icon: <History className="text-adp-blue" size={32} />,
          faqs: [
            {
              q: "O esgoto da minha casa no Cajuru entope sempre no mesmo lugar. Qual é a causa?",
              a: "Entupimento recorrente no mesmo ponto costuma indicar raiz dentro da tubulação, trecho com desnível ou gordura incrustada que a desobstrução simples não removeu. Com a vídeo inspeção, localizamos a causa exata e indicamos a correção certa, sem quebra desnecessária."
            },
            {
              q: "Vocês atendem a Vila Oficinas e os conjuntos do Cajuru?",
              a: "Sim, atendemos todo o Cajuru — Vila Oficinas, conjuntos habitacionais e ruas residenciais do bairro — com desentupimento de esgoto, pia, ralo e vaso, caça-vazamentos e limpeza de caixa de gordura."
            },
            {
              q: "Quanto custa uma desentupidora no Cajuru?",
              a: "Depende do ponto entupido e da causa da obstrução. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação."
            },
            {
              q: "Rede antiga de manilha pode receber hidrojateamento no Cajuru?",
              a: "Depende do estado da tubulação. A equipe avalia primeiro — inclusive com vídeo inspeção quando necessário — e ajusta método e pressão ao material do cano, para desobstruir sem danificar conexões antigas."
            }
          ]
        };

      case 'PINHEIRINHO':
        return {
          typeLabel: "Desentupidora no Pinheirinho — Comércio, Casas e Eixo Sul",
          subheadline: `Desentupimento de esgoto, caixa de gordura e encanador no Pinheirinho, no eixo da Av. Winston Churchill e do Terminal do Pinheirinho, com orçamento antes de começar.`,
          editorial: `O Pinheirinho é um dos bairros mais movimentados da zona sul de Curitiba, com comércio forte ao longo da Avenida Winston Churchill e da Rua Nicola Pellanda, a região do Terminal do Pinheirinho, casas e sobrados antigos e pequenos galpões e oficinas. Esse perfil gera chamados variados: caixa de gordura de lanchonetes e restaurantes saturando, esgoto de casas mais antigas voltando pelo ralo e redes de oficinas e comércios obstruídas por gordura e resíduos. A ADP atende o Pinheirinho a partir da base no CIC, bairro vizinho, com máquina rotativa, hidrojateamento e vídeo inspeção, sempre com avaliação no local e valor informado antes de começar.`,
          highlight: `Base vizinha no CIC: atendimento residencial e comercial no Pinheirinho, inclusive limpeza programada de caixa de gordura.`,
          icon: <Factory className="text-adp-orange" size={32} />,
          faqs: [
            {
              q: "Vocês atendem comércios e restaurantes no Pinheirinho?",
              a: "Sim. Limpamos e desentupimos caixas de gordura, ralos e redes de restaurantes, lanchonetes e mercados do eixo da Av. Winston Churchill e da Rua Nicola Pellanda, com horário combinado para não parar o expediente e possibilidade de limpeza programada."
            },
            {
              q: "O esgoto da minha casa no Pinheirinho está voltando. O que pode ser?",
              a: "Em casas mais antigas do bairro, as causas comuns são gordura endurecida na rede, raízes na tubulação e caixa de inspeção cheia. A equipe localiza o ponto com a máquina rotativa e, se o entupimento for recorrente, confirma a causa com vídeo inspeção."
            },
            {
              q: "Quanto custa uma desentupidora no Pinheirinho?",
              a: "Depende do ponto entupido e da causa da obstrução. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação, sem preço inventado por telefone."
            },
            {
              q: "A ADP atende urgência no Pinheirinho à noite e no fim de semana?",
              a: "Emergências como retorno de esgoto e vaso transbordando são atendidas conforme a escala e a disponibilidade do dia. Chame no WhatsApp (41) 98517-1966, informe a rua e o que está acontecendo, e a central confirma o atendimento disponível."
            }
          ]
        };

      case 'CAPAO_RASO':
        return {
          typeLabel: "Desentupidora no Capão Raso — Sobrados, Prédios e Comércio da República Argentina",
          subheadline: `Desentupimento e encanador no Capão Raso: esgoto, pia e caixa de gordura no eixo da Av. República Argentina e do Terminal do Capão Raso, com orçamento antes de começar.`,
          editorial: `O Capão Raso, na zona sul de Curitiba, mistura sobrados e casas, prédios residenciais baixos e um comércio intenso ao longo da Avenida República Argentina, na região do Terminal do Capão Raso, vizinho do Pinheirinho, do Novo Mundo e da Fanny. Os chamados mais comuns no bairro são a pia de cozinha travada por gordura, a caixa de inspeção do quintal voltando água e as redes de prédios e comércios com escoamento lento. A ADP atende o Capão Raso a partir da base no CIC com máquina rotativa, hidrojateamento para redes com gordura incrustada e vídeo inspeção para entupimento recorrente, com avaliação no local e valor informado antes de começar.`,
          highlight: `Atendimento em casas, prédios e comércios no Capão Raso, com diagnóstico por vídeo inspeção quando o entupimento volta sempre no mesmo ponto.`,
          icon: <HomeIcon className="text-adp-blue" size={32} />,
          faqs: [
            {
              q: "Vocês atendem prédios e condomínios no Capão Raso?",
              a: "Sim. Atendemos prédios residenciais e comerciais do Capão Raso com desentupimento de prumadas, ramais e caixas coletivas, com ordem de serviço e nota fiscal para a administração ou síndico."
            },
            {
              q: "A pia da minha cozinha no Capão Raso vive entupindo de gordura. Tem solução definitiva?",
              a: "A desobstrução com máquina rotativa remove o bloqueio e o hidrojateamento limpa a gordura incrustada na parede do cano, que é o que faz o entupimento voltar rápido. A equipe avalia a rede no local e indica o método certo para o seu caso."
            },
            {
              q: "Quanto custa uma desentupidora no Capão Raso?",
              a: "Depende do ponto entupido, de onde está a obstrução e do método necessário. O técnico avalia no local e informa o valor antes de começar — nada de preço fechado por telefone sem ver o problema."
            },
            {
              q: "A ADP atende comércio da Av. República Argentina, no Capão Raso?",
              a: "Sim, restaurantes, lanchonetes, lojas e mercados do eixo da República Argentina e da região do Terminal do Capão Raso, inclusive com limpeza programada de caixa de gordura em horário combinado."
            }
          ]
        };

      case 'XAXIM':
        return {
          typeLabel: "Desentupidora no Xaxim — Casas, Sobrados e Comércio da Zona Sul",
          subheadline: `Desentupimento de esgoto, pia e caixa de gordura e encanador no Xaxim, no eixo da Rua Francisco Derosso e da Av. Brasília, com orçamento antes de começar.`,
          editorial: `O Xaxim, na zona sul de Curitiba, é um bairro predominantemente residencial, de casas e sobrados, com comércio de bairro ao longo da Rua Francisco Derosso e da Avenida Brasília, vizinho do Boqueirão, do Hauer, do Alto Boqueirão e do Capão Raso. Os chamados mais comuns no bairro são a pia de cozinha travada por gordura, o esgoto voltando pela caixa de inspeção do quintal e os ralos de banheiro e área de serviço com escoamento lento. Em casas mais antigas do Xaxim, raízes e gordura endurecida na rede são causas frequentes de entupimento recorrente. A ADP atende o Xaxim a partir da base no CIC, com máquina rotativa, hidrojateamento e vídeo inspeção, sempre com avaliação no local e valor informado antes de começar.`,
          highlight: `Atendimento residencial e comercial no Xaxim, com vídeo inspeção para diagnosticar entupimento que volta sempre no mesmo ponto.`,
          icon: <HomeIcon className="text-adp-blue" size={32} />,
          faqs: [
            {
              q: "O esgoto da minha casa no Xaxim está voltando pela caixa do quintal. O que pode ser?",
              a: "As causas mais comuns no bairro são gordura endurecida na rede, raízes invadindo a tubulação e caixa de inspeção cheia. A equipe desobstrui com máquina rotativa e, se o problema for recorrente, confirma a causa com vídeo inspeção antes de indicar a solução definitiva."
            },
            {
              q: "Vocês atendem comércios da Rua Francisco Derosso, no Xaxim?",
              a: "Sim. Atendemos lojas, lanchonetes, restaurantes e mercados do eixo da Rua Francisco Derosso e da Av. Brasília, com desentupimento e limpeza de caixa de gordura, inclusive em horário combinado para não parar o expediente."
            },
            {
              q: "Quanto custa uma desentupidora no Xaxim?",
              a: "Depende do ponto entupido e da causa da obstrução. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação, sem preço inventado por telefone."
            },
            {
              q: "A ADP atende urgência no Xaxim à noite e no fim de semana?",
              a: "Emergências como retorno de esgoto e vaso transbordando são atendidas conforme a escala e a disponibilidade do dia. Chame no WhatsApp (41) 98517-1966, informe a rua e o que está acontecendo, e a central confirma o atendimento disponível."
            }
          ]
        };

      case 'HAUER':
        return {
          typeLabel: "Desentupidora no Hauer — Comércio, Galpões e Eixo da Linha Verde",
          subheadline: `Desentupimento de esgoto e caixa de gordura e encanador no Hauer, no eixo da Av. Marechal Floriano Peixoto, do Terminal do Hauer e da Linha Verde, com orçamento antes de começar.`,
          editorial: `O Hauer, na zona sul de Curitiba, mistura casas e sobrados com um comércio forte ao longo da Avenida Marechal Floriano Peixoto, a região do Terminal do Hauer, galpões, oficinas e empresas no eixo da Linha Verde, vizinho do Boqueirão, do Xaxim e da Fanny. Esse perfil gera chamados variados: caixa de gordura de restaurantes e lanchonetes saturando, redes de galpões e oficinas obstruídas por resíduos e esgoto de casas mais antigas voltando pelo ralo. A ADP atende o Hauer a partir da base no CIC com máquina rotativa, hidrojateamento de alta pressão para redes comerciais e industriais leves e vídeo inspeção, com avaliação no local e valor informado antes de começar.`,
          highlight: `Atendimento em casas, comércios e galpões no Hauer, inclusive limpeza programada de caixa de gordura para empresas e restaurantes.`,
          icon: <Factory className="text-adp-orange" size={32} />,
          faqs: [
            {
              q: "Vocês atendem galpões e empresas no Hauer?",
              a: "Sim. Atendemos galpões, oficinas e empresas do eixo da Linha Verde e da Av. Marechal Floriano Peixoto com hidrojateamento, sucção e limpeza de caixas e redes coletivas, com ordem de serviço e nota fiscal."
            },
            {
              q: "A caixa de gordura do meu restaurante no Hauer vive saturando. Tem como programar a limpeza?",
              a: "Tem. Além do atendimento de urgência, a ADP faz limpeza programada de caixa de gordura para restaurantes, lanchonetes e mercados do Hauer, em horário combinado, para o comércio não parar e o entupimento não voltar no meio do expediente."
            },
            {
              q: "Quanto custa uma desentupidora no Hauer?",
              a: "Depende do ponto entupido, da extensão da rede e do método necessário. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação."
            },
            {
              q: "Rede antiga de casa no Hauer pode receber hidrojateamento?",
              a: "Depende do estado da tubulação. A equipe avalia primeiro — inclusive com vídeo inspeção quando necessário — e ajusta método e pressão ao material do cano, para desobstruir sem danificar conexões antigas."
            }
          ]
        };

      case 'TATUQUARA':
        return {
          typeLabel: "Desentupidora no Tatuquara — Conjuntos, Ceasa e Eixo da BR-116",
          subheadline: `Desentupimento de esgoto, pia e caixa de gordura e encanador no Tatuquara, na região da Ceasa e do eixo da BR-116, com orçamento antes de começar.`,
          editorial: `O Tatuquara, no extremo sul de Curitiba, é um dos bairros mais populosos da cidade: conjuntos habitacionais, casas e sobrados, comércio de bairro e, na mesma região, a Ceasa Curitiba e galpões e empresas de logística no eixo da BR-116, vizinho do Campo de Santana, do Caximba e do Umbará. Os chamados mais comuns são o esgoto de conjuntos e casas voltando pela caixa de inspeção, a pia travada por gordura e as caixas de gordura de mercados, restaurantes e refeitórios da região da Ceasa saturando. Em redes de conjuntos mais antigos, gordura endurecida e raízes causam entupimento recorrente. A ADP atende o Tatuquara a partir da base no CIC, com máquina rotativa, hidrojateamento e vídeo inspeção, sempre com avaliação no local e valor informado antes de começar.`,
          highlight: `Atendimento em casas, conjuntos, comércios e galpões no Tatuquara, inclusive limpeza programada de caixa de gordura para empresas da região da Ceasa.`,
          icon: <Factory className="text-adp-orange" size={32} />,
          faqs: [
            {
              q: "O esgoto do meu conjunto no Tatuquara está voltando. O que pode ser?",
              a: "Em conjuntos e casas do bairro, as causas mais comuns são gordura endurecida na rede, caixa de inspeção cheia e raízes invadindo a tubulação. A equipe desobstrui com máquina rotativa e, quando o problema volta sempre no mesmo ponto, confirma a causa com vídeo inspeção antes de indicar a solução definitiva."
            },
            {
              q: "Vocês atendem empresas e galpões da região da Ceasa, no Tatuquara?",
              a: "Sim. Atendemos mercados, restaurantes, refeitórios, galpões e empresas da região da Ceasa e do eixo da BR-116 com hidrojateamento, sucção e limpeza de caixas de gordura e redes coletivas, com ordem de serviço e nota fiscal."
            },
            {
              q: "Quanto custa uma desentupidora no Tatuquara?",
              a: "Depende do ponto entupido, da extensão da rede e do método necessário. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação, sem preço inventado por telefone."
            },
            {
              q: "A ADP atende urgência no Tatuquara à noite e no fim de semana?",
              a: "Emergências como retorno de esgoto e vaso transbordando são atendidas conforme a escala e a disponibilidade do dia. Chame no WhatsApp (41) 98517-1966, informe a rua e o que está acontecendo, e a central confirma o atendimento disponível."
            }
          ]
        };

      case 'CAMPO_DE_SANTANA':
        return {
          typeLabel: "Desentupidora no Campo de Santana — Casas, Conjuntos e Bairro em Crescimento",
          subheadline: `Desentupimento de esgoto, pia e ralo e encanador no Campo de Santana, no eixo da Rua Angelo Tozim, com orçamento antes de começar.`,
          editorial: `O Campo de Santana, no extremo sul de Curitiba, é um bairro em crescimento, de casas, sobrados e conjuntos habitacionais, com comércio de bairro ao longo da Rua Angelo Tozim, vizinho do Tatuquara, do Umbará e do Caximba. Os chamados mais comuns são a pia de cozinha travada por gordura, o ralo de banheiro e de área de serviço com escoamento lento e o esgoto voltando pela caixa de inspeção do quintal. Em casas de conjuntos mais antigos do bairro, raízes e gordura endurecida na rede causam entupimento que volta sempre. A ADP atende o Campo de Santana a partir da base no CIC, com máquina rotativa, hidrojateamento e vídeo inspeção, sempre com avaliação no local e valor informado antes de começar.`,
          highlight: `Atendimento residencial e comercial no Campo de Santana, com vídeo inspeção para diagnosticar entupimento recorrente sem quebrar piso nem quintal.`,
          icon: <HomeIcon className="text-adp-blue" size={32} />,
          faqs: [
            {
              q: "A pia da minha casa no Campo de Santana vive entupindo de gordura. Como resolve de vez?",
              a: "A equipe desobstrui o ramal com máquina rotativa e, se a gordura já endureceu na rede, completa com hidrojateamento, que lava a parede interna do cano. Se o entupimento volta sempre no mesmo ponto, a vídeo inspeção mostra a causa antes de qualquer quebra."
            },
            {
              q: "Vocês atendem comércios da Rua Angelo Tozim, no Campo de Santana?",
              a: "Sim. Atendemos lojas, lanchonetes, restaurantes e mercados do eixo da Rua Angelo Tozim e das ruas dos conjuntos, com desentupimento e limpeza de caixa de gordura, inclusive em horário combinado para não parar o expediente."
            },
            {
              q: "Quanto custa uma desentupidora no Campo de Santana?",
              a: "Depende do ponto entupido e da causa da obstrução. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação, sem preço inventado por telefone."
            },
            {
              q: "O esgoto está voltando pela caixa do quintal no Campo de Santana. É urgência?",
              a: "É. Evite usar pias, vasos e ralos até a equipe chegar, para não piorar o retorno. Chame no WhatsApp (41) 98517-1966: emergências são atendidas conforme a escala e a disponibilidade do dia, e a central confirma o atendimento disponível."
            }
          ]
        };


      case 'UMBARA':
        return {
          typeLabel: "Desentupidora no Umbará — Casas, Chácaras e Fossa Séptica",
          subheadline: `Desentupimento de esgoto, limpeza de fossa e encanador no Umbará, bairro de casas e chácaras no extremo sul de Curitiba, com orçamento antes de começar.`,
          editorial: `O Umbará, no extremo sul de Curitiba, vizinho do Tatuquara, do Campo de Santana e do Ganchinho, mistura casas, chácaras e sítios com trechos ainda rurais. Muitas propriedades usam fossa séptica e sumidouro, e os chamados mais comuns são a fossa cheia voltando pelo ralo, o esgoto lento em redes longas de quintal e a caixa de inspeção obstruída por raízes e gordura. Por ser um bairro extenso e afastado, o atendimento precisa ir com o equipamento certo já na primeira visita. A ADP atende o Umbará a partir da base no CIC, com caminhão de sucção auto-vácuo para fossa, máquina rotativa, hidrojateamento e vídeo inspeção, sempre com avaliação no local e valor informado antes de começar.`,
          highlight: `Atendimento em casas, chácaras e sítios no Umbará, inclusive limpeza de fossa séptica com caminhão auto-vácuo e destinação correta dos resíduos.`,
          icon: <HomeIcon className="text-adp-blue" size={32} />,
          faqs: [
            {
              q: "A fossa da minha chácara no Umbará está cheia. Vocês fazem a limpeza?",
              a: "Sim. A limpeza é feita com caminhão de sucção auto-vácuo, com esgotamento da fossa e destinação correta dos resíduos. Se o problema voltar rápido, a equipe verifica se há obstrução na tubulação de entrada ou no sumidouro."
            },
            {
              q: "O esgoto da minha casa no Umbará está lento e voltando pelo ralo. O que pode ser?",
              a: "Em casas e chácaras do bairro, as causas mais comuns são fossa ou caixa de inspeção cheia, raízes invadindo a tubulação e gordura endurecida em redes longas de quintal. A equipe desobstrui com máquina rotativa e, quando o entupimento volta sempre no mesmo ponto, confirma a causa com vídeo inspeção."
            },
            {
              q: "Quanto custa uma desentupidora no Umbará?",
              a: "Depende do ponto entupido, da extensão da rede e do método necessário. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação, sem preço inventado por telefone."
            },
            {
              q: "A ADP atende urgência no Umbará à noite e no fim de semana?",
              a: "Emergências como retorno de esgoto e fossa transbordando são atendidas conforme a escala e a disponibilidade do dia. Chame no WhatsApp (41) 98517-1966, informe a rua e o que está acontecendo, e a central confirma o atendimento disponível."
            }
          ]
        };

      case 'CAXIMBA':
        return {
          typeLabel: "Desentupidora no Caximba — Casas, Vila Caximba e Eixo da BR-116",
          subheadline: `Desentupimento de esgoto, pia e ralo e encanador no Caximba, na região da Vila Caximba e do eixo da BR-116, com orçamento antes de começar.`,
          editorial: `O Caximba, no extremo sul de Curitiba, vizinho do Tatuquara, do Campo de Santana e do Umbará, reúne casas, conjuntos e a região da Vila Caximba, no eixo da BR-116 e nas margens do Rio Barigui. Os chamados mais comuns são o esgoto voltando pela caixa de inspeção em casas de conjunto, a pia travada por gordura e, em trechos sem rede coletora completa, a fossa séptica cheia. Em redes mais antigas do bairro, raízes e gordura endurecida causam entupimento que volta sempre no mesmo ponto. A ADP atende o Caximba a partir da base no CIC, com máquina rotativa, hidrojateamento, vídeo inspeção e caminhão auto-vácuo para fossa, sempre com avaliação no local e valor informado antes de começar.`,
          highlight: `Atendimento residencial no Caximba, com vídeo inspeção para diagnosticar entupimento recorrente sem quebrar piso nem quintal.`,
          icon: <HomeIcon className="text-adp-blue" size={32} />,
          faqs: [
            {
              q: "O esgoto da minha casa no Caximba está voltando pela caixa do quintal. É urgência?",
              a: "É. Evite usar pias, vasos e ralos até a equipe chegar, para não piorar o retorno. Chame no WhatsApp (41) 98517-1966: emergências são atendidas conforme a escala e a disponibilidade do dia, e a central confirma o atendimento disponível."
            },
            {
              q: "Vocês fazem limpeza de fossa no Caximba?",
              a: "Sim. Em trechos do bairro sem rede coletora completa, a limpeza da fossa séptica é feita com caminhão de sucção auto-vácuo e destinação correta dos resíduos, com verificação da tubulação de entrada e do sumidouro."
            },
            {
              q: "Quanto custa uma desentupidora no Caximba?",
              a: "Depende do ponto entupido, da extensão da rede e do método necessário. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação, sem preço inventado por telefone."
            },
            {
              q: "A pia da minha casa no Caximba vive entupindo de gordura. Como resolve de vez?",
              a: "A equipe desobstrui o ramal com máquina rotativa e, se a gordura já endureceu na rede, completa com hidrojateamento, que lava a parede interna do cano. Se o entupimento volta sempre no mesmo ponto, a vídeo inspeção mostra a causa antes de qualquer quebra."
            }
          ]
        };

      case 'GANCHINHO':
        return {
          typeLabel: "Desentupidora no Ganchinho — Casas, Conjuntos e Chácaras",
          subheadline: `Desentupimento de esgoto, pia, caixa de gordura e fossa e encanador no Ganchinho, vizinho do Sítio Cercado e do Umbará, com orçamento antes de começar.`,
          editorial: `O Ganchinho, na zona sul de Curitiba, vizinho do Sítio Cercado, do Umbará e do Hauer, mistura conjuntos habitacionais e casas com chácaras e trechos mais afastados. Os chamados mais comuns são o esgoto de casas e conjuntos voltando pela caixa de inspeção, a pia e a caixa de gordura travadas por gordura no comércio de bairro e, nas chácaras e casas afastadas, a fossa séptica cheia. Em redes de conjuntos mais antigos, raízes e gordura endurecida causam entupimento recorrente. A ADP atende o Ganchinho a partir da base no CIC, com máquina rotativa, hidrojateamento, vídeo inspeção e caminhão auto-vácuo para fossa, sempre com avaliação no local e valor informado antes de começar.`,
          highlight: `Atendimento em casas, conjuntos, comércios e chácaras no Ganchinho, inclusive limpeza de fossa e de caixa de gordura programada.`,
          icon: <HomeIcon className="text-adp-blue" size={32} />,
          faqs: [
            {
              q: "O esgoto do meu conjunto no Ganchinho está voltando. O que pode ser?",
              a: "Em conjuntos e casas do bairro, as causas mais comuns são gordura endurecida na rede, caixa de inspeção cheia e raízes invadindo a tubulação. A equipe desobstrui com máquina rotativa e, quando o problema volta sempre no mesmo ponto, confirma a causa com vídeo inspeção antes de indicar a solução definitiva."
            },
            {
              q: "Vocês fazem limpeza de fossa em chácaras no Ganchinho?",
              a: "Sim. A limpeza da fossa séptica é feita com caminhão de sucção auto-vácuo e destinação correta dos resíduos. Também atendemos caixas de gordura e redes de esgoto de casas, conjuntos e comércios do bairro, com ordem de serviço e nota fiscal quando necessário."
            },
            {
              q: "Quanto custa uma desentupidora no Ganchinho?",
              a: "Depende do ponto entupido, da extensão da rede e do método necessário. O técnico avalia no local e informa o valor antes de começar qualquer procedimento — o serviço só inicia com a sua aprovação, sem preço inventado por telefone."
            },
            {
              q: "A ADP atende urgência no Ganchinho à noite e no fim de semana?",
              a: "Emergências como retorno de esgoto, vaso transbordando e fossa cheia são atendidas conforme a escala e a disponibilidade do dia. Chame no WhatsApp (41) 98517-1966, informe a rua e o que está acontecendo, e a central confirma o atendimento disponível."
            }
          ]
        };

          default: // RESIDENTIAL_FAMILY_SOBRADOS
        return {
          typeLabel: "Atendimento Residencial e Comercial Especializado",
          subheadline: `Desentupimento de pias, ralos, vasos sanitários e redes de esgoto no bairro ${locationName}.`,
          editorial: `No bairro ${locationName}, a ADP Desentupidora atende sobrados, residências térreas e comércios locais que enfrentam bloqueios em ramais de esgoto, caixas de passagem no quintal ou sifões de banheiros e cozinhas. Nossos técnicos utilizam máquinas elétricas rotativas de cabos flexíveis que removem gordura, cabelos e detritos sem danificar os encanamentos nem quebrar pisos.`,
          highlight: `Equipes volantes com atendimento técnico e orçamento transparente em todo o bairro ${locationName}.`,
          icon: <HomeIcon className="text-adp-blue" size={32} />,
          faqs: [
            {
              q: `Como é feita a desobstrução de vasos sanitários e ralos em ${locationName}?`,
              a: `Utilizamos sondas flexíveis de rotação mecânica que transpassam as curvas do encanamento e trituram a obstrução diretamente, sem riscar a louça sanitária nem exigir a retirada desnecessária do vaso.`
            },
            {
              q: `Quanto tempo leva um atendimento de desentupimento residencial em ${locationName}?`,
              a: `A maioria das desobstruções domésticas (pias, ralos ou vasos) é concluída entre 30 e 60 minutos após o diagnóstico técnico inicial do local de bloqueio.`
            },
            {
              q: `Como prevenir o retorno de entupimentos no esgoto doméstico em ${locationName}?`,
              a: `Evite descartar óleo de cozinha na pia, utilize grelhas protetoras nos ralos para reter cabelos e nunca jogue lenços umedecidos ou objetos no vaso sanitário.`
            }
          ]
        };
    }
  };

  const dynamic = getEditorialData();

  const profileCover = useMemo(() => {
    switch (profile) {
      case 'HEADQUARTERS_CIC':
        return BLOG_IMAGES.DIFERENCIAIS_ADP;
      case 'VERTICAL_CONDO':
        return BLOG_IMAGES.MANUTENCAO_PREVENTIVA;
      case 'GASTRONOMIC_COMMERCIAL':
        return BLOG_IMAGES.MAU_CHEIRO;
      case 'INDUSTRIAL_LOGISTIC':
        return BLOG_IMAGES.HIDROJATEAMENTO;
      case 'HISTORICAL_OLD_PIPES':
        return BLOG_IMAGES.HIDROJATEAMENTO;
      case 'SUBURBAN_RURAL_FOSSA':
        return BLOG_IMAGES.CHEGADA_40MIN;
      case 'METROPOLITAN_SCHEDULED':
      case 'METROPOLITAN_RMC':
        return BLOG_IMAGES.CHEGADA_40MIN;
      case 'RESIDENTIAL_FAMILY_SOBRADOS':
      default:
        return BLOG_IMAGES.VASO_SANITARIO;
    }
  }, [profile]);

  // 5. Schema.org JSON-LD Específico (Service + WebPage + FAQPage)
  // Nota: Não declara múltiplos LocalBusinesses físicos para evitar falsas filiais
  const localSchema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `https://adpservicos.app.br/local/${type}/${slug}#webpage`,
      "url": `https://adpservicos.app.br/local/${type}/${slug}`,
      "name": `Desentupidora em ${locationName} - ADP Serviços`,
      "description": `Serviços técnicos de desentupimento de esgotos, pias, ralos e manutenção hidráulica em ${locationName}.`,
      "inLanguage": "pt-BR",
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Início", "item": "https://adpservicos.app.br" },
          { "@type": "ListItem", "position": 2, "name": "Área de Cobertura", "item": "https://adpservicos.app.br/cobertura" },
          { "@type": "ListItem", "position": 3, "name": locationName, "item": `https://adpservicos.app.br/local/${type}/${slug}` }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": `Desentupimento em ${locationName}`,
      "serviceType": "Desentupimento e Manutenção Hidráulica",
      "description": `Atendimento técnico de desentupimento de redes coletoras de esgoto, pias, ralos e colunas prediais em ${locationName}.`,
      "provider": {
        "@id": "https://adpservicos.app.br/#organization"
      },
      "areaServed": {
        "@type": isCity ? "City" : "AdministrativeArea",
        "name": locationName
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": dynamic.faqs.map(faq => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a
        }
      }))
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      <EnhancedSEO 
        title={dm ? dm.title : `Desentupidora em ${locationName} | ADP Serviços`}
        description={`Serviços de desentupimento em ${locationName}. Desobstrução técnica de esgoto, pias, ralos e vasos sanitários com máquinas rotativas e hidrojateamento.`}
        canonicalPath={`/local/${type}/${slug}`}
        schemaData={localSchema}
        includeLocalBusiness={false}
      />

      {/* Header Local Hero - Refinado sem AI Slop */}
      <section className="bg-slate-900 text-white pt-14 pb-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 font-semibold text-blue-300 kicker font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
                <span>{dynamic.typeLabel}</span>
              </div>
              
              <h1 className="text-white font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">
                {dm ? (<>Desentupidora <span className="text-blue-400">{locationName}</span> {dm.vantagem.title}</>) : (<>Desentupidora em <span className="text-blue-400">{locationName}</span></>)}
              </h1>
              
              <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-2xl">
                {dynamic.subheadline}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a 
                  href={PHONE_LINK} 
                  className="bg-blue-600 hover:bg-blue-500 text-white py-4 px-6 rounded-xl font-bold text-base shadow-md transition flex items-center justify-center gap-3 text-center"
                >
                  <Phone size={18} fill="currentColor" />
                  <span>Ligar: {PHONE_DISPLAY}</span>
                </a>
                <a 
                  href={WHATSAPP_LINK} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-emerald-600 hover:bg-emerald-500 text-white py-4 px-6 rounded-xl font-bold text-base shadow-md transition flex items-center justify-center gap-3 text-center"
                >
                  <MessageCircle size={18} />
                  <span>Solicitar Orçamento no WhatsApp</span>
                </a>
              </div>

              <div className="pt-4 border-t border-slate-800 grid grid-cols-3 gap-2 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-1.5">
                  <Shield size={16} className="text-blue-400 flex-shrink-0" />
                  <span>Avaliação no Local</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Wrench size={16} className="text-blue-400 flex-shrink-0" />
                  <span>Diagnóstico Técnico</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin size={16} className="text-blue-400 flex-shrink-0" />
                  <span>Base no CIC</span>
                </div>
              </div>
            </div>

            {/* Imagem de Capa 16:9 Correspondente ao Perfil com Logo Sobreposta */}
            <div className="lg:col-span-5">
              <BlogCover 
                image={profileCover.image}
                alt={profileCover.alt}
                titleAttr={profileCover.titleAttr}
                priority={true}
                className="shadow-xl border border-slate-700/80"
              />
              <div className="mt-2 text-right">
                <span className="text-xs text-slate-400">
                  {profileCover.tag} · Atendimento em {locationName}
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>
      <div className="faixa-obra h-3" aria-hidden="true" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {desentLoc && <DesentupidoraMateria loc={desentLoc} pagePath={`/local/${type}/${slug}`} />}

          <article className="pt-8 border-t-2 border-slate-900">
             <div className="flex items-center gap-4 mb-6">
               <div className="p-3 bg-blue-50 rounded-xl text-blue-700">
                 {dynamic.icon}
               </div>
               <div>
                 <span className="text-blue-700 block kicker font-semibold">Diagnóstico no Local</span>
                 <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                   Atendimento Técnico de Desentupimento em {locationName}
                 </h2>
               </div>
             </div>
             
             <div className="text-slate-700 text-base leading-relaxed space-y-4">
                <p>{dynamic.editorial}</p>
                <p>
                  A <strong>ADP Desentupidora</strong> atende residências, edifícios e comércios em <strong>{locationName}</strong> com foco em diagnóstico não invasivo. As desobstruções são realizadas com maquinário mecânico rotativo e hidrojateamento de alta pressão, conforme a condição da rede e o acesso disponível. A necessidade de abertura ou reparo é avaliada no local.
                </p>
             </div>

             <div className="mt-8 p-6 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-4">
                <Shield className="text-emerald-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Transparência Operacional</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Sede da empresa: {COMPANY_ADDRESS}, {COMPANY_NEIGHBORHOOD}, {COMPANY_CITY} - {COMPANY_STATE}. Atendimento prestado em {locationName} por equipes técnicas volantes com avaliação no local antes de iniciar qualquer serviço.
                  </p>
                </div>
             </div>
          </article>

          <LocalAccessGuidance name={locationName} metro={isCity} />
          {/* Seção de Transparência de Preço com Foto 16:9 */}
          <section className="pt-8 border-t-2 border-slate-900">
            <div className="grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5">
                <BlogCover 
                  image={BLOG_IMAGES.PRECO.image}
                  alt={BLOG_IMAGES.PRECO.alt}
                  titleAttr={BLOG_IMAGES.PRECO.titleAttr}
                  className="shadow-sm"
                />
              </div>
              <div className="md:col-span-7 space-y-3">
                <span className="text-blue-700 kicker font-semibold">Valores e Condições</span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Como é Calculado o Serviço em {locationName}?
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {BLOG_IMAGES.PRECO.summary}
                </p>
                <div className="pt-1">
                  <a 
                    href={PHONE_LINK} 
                    className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition"
                  >
                    Consultar Preço: {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </div>
          </section>

          <VideoCTA location={locationName} />

          {/* Bairros do município (inventário territorial) */}
          {isCity && <CityNeighborhoodsHub citySlug={slug} />}


          {/* Serviços Disponíveis na Região */}
          <section className="pt-8 border-t-2 border-slate-900">
            <h3 className="text-2xl font-bold mb-6 text-slate-900">
              Serviços Prestados em {locationName}:
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {SERVICES.map((s, idx) => (
                <Link 
                  key={idx} 
                  to={`/servicos/${s.slug}`}
                  className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all group block"
                >
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-700 transition">
                    {s.title}
                  </h4>
                  <p className="text-slate-600 text-xs leading-relaxed mb-2">{s.shortDesc}</p>
                  <span className="text-xs font-semibold text-blue-700 flex items-center gap-1">
                    Ver detalhes &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* FAQs Locais Diferenciadas */}
          <section className="pt-8 border-t-2 border-slate-900">
            <h3 className="text-2xl font-bold mb-6 text-slate-900 flex items-center gap-2">
              <HelpCircle className="text-blue-700" size={24} />
              <span>Dúvidas Frequentes: {locationName}</span>
            </h3>
            <div className="space-y-3">
              {dynamic.faqs.map((faq, idx) => (
                <div key={idx} className="bg-slate-50 rounded-xl border border-slate-200/80 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full text-left px-5 py-4 font-bold text-slate-800 flex justify-between items-center hover:bg-slate-100 transition"
                    aria-expanded={openFaq === idx}
                  >
                    <span className="pr-4 text-base">{faq.q}</span>
                    <ChevronDown className={`transition-transform duration-200 text-blue-700 flex-shrink-0 ${openFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-200/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <div className="pt-6 border-t border-slate-200 flex flex-wrap gap-4 justify-between items-center text-sm">
            <Link to="/cobertura" className="text-blue-700 font-bold hover:underline">
              &larr; Ver Todas as Cidades e Bairros Atendidos
            </Link>
            <Link to="/mapa-do-site" className="text-slate-500 hover:text-blue-700">
              Mapa Geral do Site
            </Link>
          </div>
        </div>

        {/* Sidebar Lateral */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            <div className="bg-slate-900 text-white p-7 rounded-2xl shadow-md border border-slate-800 space-y-4">
              <span className="text-blue-400 block kicker font-semibold">
                Atendimento Técnico
              </span>
              <h3 className="text-xl font-bold leading-tight">
                Equipe Volante em {locationName}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Equipes técnicas preparadas para desentupimentos residenciais, comerciais e industriais com máquinas rotativas e hidrojateamento.
              </p>
              
              <div className="space-y-2.5 pt-2">
                <a 
                  href={PHONE_LINK} 
                  className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3.5 px-4 rounded-xl font-bold text-base shadow transition"
                >
                  <Phone size={18} fill="currentColor" />
                  <span>{PHONE_DISPLAY}</span>
                </a>
                
                <a 
                  href={WHATSAPP_LINK} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-4 rounded-xl font-bold text-sm shadow transition"
                >
                  <MessageCircle size={18} />
                  <span>WhatsApp de Plantão</span>
                </a>
              </div>

              <div className="pt-3 border-t border-slate-800 text-xs text-slate-400">
                Base Operacional: {COMPANY_ADDRESS}, {COMPANY_NEIGHBORHOOD}.
              </div>
            </div>

            <LeadForm />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default LocationPage;
