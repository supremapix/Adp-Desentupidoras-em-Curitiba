import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Phone, 
  MessageCircle, 
  ChevronDown, 
  MapPin, 
  Award, 
  Zap, 
  Building2, 
  Truck,
  CheckCircle2,
  FileCheck
} from 'lucide-react';
import { 
  PHONE_DISPLAY, 
  PHONE_LINK, 
  WHATSAPP_LINK, 
  COMPANY_ADDRESS, 
  COMPANY_NEIGHBORHOOD, 
  COMPANY_CITY,
  SERVICES 
} from '../constants';
import EnhancedSEO from '../components/EnhancedSEO';
import LeadForm from '../components/LeadForm';
import VideoCTA from '../components/VideoCTA';
import { BlogCover, BLOG_IMAGES } from '../components/BlogCover';

const CuritibaSEOPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const curitibaFaqs = [
    {
      q: "Como solicitar um orçamento de desentupimento em Curitiba?",
      a: "Fale com a ADP por telefone ou WhatsApp e diga se o ponto afetado fica em casa, no comércio ou em uma área comum do condomínio. O orçamento depende do acesso à tubulação, do trecho afetado e do método necessário. Antes de agendar, pergunte se a avaliação tem custo; antes de autorizar o serviço, confirme o que está incluído no valor apresentado."
    },
    {
      q: "Quais tipos de desentupimento são realizados em Curitiba?",
      a: "Realizamos desobstrução de ramais de pias, ralos, vasos sanitários, caixas de gordura, colunas prediais de esgoto e redes pluviais em toda a capital paranaense."
    },
    {
      q: "Onde fica a base da ADP em Curitiba?",
      a: `Nossa sede e base operacional estão localizadas na ${COMPANY_ADDRESS}, no bairro ${COMPANY_NEIGHBORHOOD}, em ${COMPANY_CITY} - PR. A partir dessa localização estratégica, nossas equipes volantes atendem rapidamente os diversos bairros da cidade.`
    },
    {
      q: "Como é confirmada a conclusão do serviço?",
      a: "Ao término do procedimento, o fluxo da tubulação é testado na presença do cliente para comprovação da desobstrução, com orientações técnicas e registro do serviço executado."
    },
    {
      q: "Como é preservada a estrutura de pisos e paredes durante o serviço?",
      a: "A equipe verifica se é possível trabalhar pelo ralo ou pela caixa de inspeção. O método depende das condições da tubulação e, se for necessário abrir um trecho, isso deve ser informado antes do serviço."
    }
  ];

  const curitibaSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": curitibaFaqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return (
    <div className="bg-white">
      <EnhancedSEO 
        title="Desentupidora em Curitiba | Atendimento Técnico ADP"
        description="Serviços especializados de desentupimento em Curitiba. Desobstrução de esgoto, pias, ralos, vasos sanitários e caça vazamentos com base no CIC."
        keywords="desentupidora em curitiba, desentupimento em curitiba, desentupidora de esgoto curitiba, desentupidora cic, desentupidora batel, desentupidora agua verde"
        canonicalPath="/desentupidora-curitiba"
        schemaData={curitibaSchema}
      />

      {/* Hero Master SEO - Design Refinado e Autêntico */}
      <section className="bg-slate-900 text-white pt-14 pb-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            
            {/* Texto e Ações */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 font-semibold text-blue-300 kicker font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
                <span>Base Física no CIC · Cobertura em Todos os Bairros de Curitiba</span>
              </div>
              
              <h1 className="text-white font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">
                Desentupidora em Curitiba com Atendimento Técnico Especializado
              </h1>
              
              <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-2xl">
                Soluções profissionais para desobstrução de esgotos, redes pluviais, ramais de pias e ralos em residências, condomínios e estabelecimentos comerciais de Curitiba com avaliação no local.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a 
                  href={PHONE_LINK} 
                  className="bg-blue-600 hover:bg-blue-500 text-white px-7 py-4 rounded-xl font-bold text-base sm:text-lg shadow-md transition flex items-center justify-center gap-3 text-center"
                >
                  <Phone size={20} fill="currentColor" />
                  <span>Ligar: {PHONE_DISPLAY}</span>
                </a>
                <a 
                  href={WHATSAPP_LINK} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-7 py-4 rounded-xl font-bold text-base sm:text-lg shadow-md transition flex items-center justify-center gap-3 text-center"
                >
                  <MessageCircle size={20} />
                  <span>Orçamento no WhatsApp</span>
                </a>
              </div>

              <div className="pt-4 border-t border-slate-800 grid grid-cols-3 gap-2 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-1.5">
                  <Shield size={16} className="text-blue-400 flex-shrink-0" />
                  <span>Avaliação no Local</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FileCheck size={16} className="text-blue-400 flex-shrink-0" />
                  <span>Orçamento Claro</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin size={16} className="text-blue-400 flex-shrink-0" />
                  <span>Sede no CIC</span>
                </div>
              </div>
            </div>

            {/* Imagem de Capa 16:9 Logística no CIC com Logo Sobreposta */}
            <div className="lg:col-span-5">
              <BlogCover 
                image={BLOG_IMAGES.CHEGADA_40MIN.image}
                alt={BLOG_IMAGES.CHEGADA_40MIN.alt}
                titleAttr={BLOG_IMAGES.CHEGADA_40MIN.titleAttr}
                priority={true}
                className="shadow-xl border border-slate-700/80"
              />
              <div className="mt-2 text-right">
                <span className="text-xs text-slate-400">
                  {BLOG_IMAGES.CHEGADA_40MIN.tag} · Curitiba CIC
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>
      <div className="faixa-obra h-3" aria-hidden="true" />

      {/* Destaques Técnicos e Estrutura */}
      <div className="bg-slate-50 py-8 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200/80 text-center">
            <div className="text-lg font-bold text-slate-900 mb-0.5">Sede no CIC</div>
            <div className="text-slate-500 text-xs font-medium">Base Própria em Curitiba</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200/80 text-center">
            <div className="text-lg font-bold text-slate-900 mb-0.5">Diagnóstico</div>
            <div className="text-slate-500 text-xs font-medium">Avaliação no Local</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200/80 text-center">
            <div className="text-lg font-bold text-slate-900 mb-0.5">Acessos existentes</div>
            <div className="text-slate-500 text-xs font-medium">Uso conforme avaliação</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200/80 text-center">
            <div className="text-lg font-bold text-slate-900 mb-0.5">Orçamento prévio</div>
            <div className="text-slate-500 text-xs font-medium">Aprovação antes de executar</div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-14">
            
            {/* Artigo Principal */}
            <article className="prose prose-slate max-w-none text-slate-700">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
                Como Atua a ADP Desentupidora em Curitiba
              </h2>
              <p className="leading-relaxed mb-4 text-base sm:text-lg">
                Com base estabelecida no bairro Cidade Industrial de Curitiba (CIC), na Rua Luiz Maltaca, a <strong>ADP Desentupidora</strong> presta serviços especializados de manutenção e desobstrução hidráulica para clientes residenciais, síndicos prediais e estabelecimentos comerciais.
              </p>
              <p className="leading-relaxed mb-6 text-base">
                Água voltando pelo ralo, escoamento lento e mau cheiro ajudam a indicar por onde começar a avaliação, mas não identificam sozinhos o ponto do entupimento. Em casa, informe se o problema afeta só uma pia ou vários pontos. Em condomínio, diga se também ocorre em outras unidades e avise o síndico; em comércio, informe se o retorno interrompe o uso de banheiros ou da cozinha. A equipe avalia o acesso e o estado da tubulação antes de indicar o método de desobstrução.
              </p>

              {/* Capa 16:9 Ilustrando Diferenciais da Empresa */}
              <div className="my-8 not-prose">
                <BlogCover 
                  image={BLOG_IMAGES.DIFERENCIAIS_ADP.image}
                  alt={BLOG_IMAGES.DIFERENCIAIS_ADP.alt}
                  titleAttr={BLOG_IMAGES.DIFERENCIAIS_ADP.titleAttr}
                  className="shadow-sm border border-slate-200"
                />
                <p className="text-xs text-slate-500 mt-2 text-center italic">
                  {BLOG_IMAGES.DIFERENCIAIS_ADP.summary}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 my-8 not-prose">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                  <Award className="text-blue-700 mb-3" size={30} />
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Equipamentos Profissionais</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Sondas rotativas desincrustadoras para ramais internos e hidrojateamento de alta pressão para tubulações de grande diâmetro e caixas de gordura.
                  </p>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                  <Zap className="text-blue-700 mb-3" size={30} />
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Atendimento Direto</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    A equipe da ADP recebe o chamado diretamente. Informe o bairro, os pontos afetados e quando o problema começou; antes de autorizar, confirme no orçamento qual trecho será atendido e o que está incluído.
                  </p>
                </div>
              </div>

              {/* Bloco de Condomínios com Imagem 16:9 */}
              <div className="my-8 not-prose bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200">
                <div className="grid md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-6">
                    <BlogCover 
                      image={BLOG_IMAGES.MANUTENCAO_PREVENTIVA.image}
                      alt={BLOG_IMAGES.MANUTENCAO_PREVENTIVA.alt}
                      titleAttr={BLOG_IMAGES.MANUTENCAO_PREVENTIVA.titleAttr}
                    />
                  </div>
                  <div className="md:col-span-6 space-y-2">
                    <span className="text-xs font-bold uppercase text-blue-700">Prédios e Condomínios</span>
                    <h3 className="text-lg font-bold text-slate-900">Manutenção Preventiva de Colunas e Prumadas</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Atendimento especializado para síndicos e administradoras em Curitiba. Limpeza preventiva programada para evitar refluxo em apartamentos térreos.
                    </p>
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-slate-900 mb-4 not-prose">
                Serviços Prestados em Curitiba
              </h2>
              <ul className="space-y-2 mb-6 not-prose">
                {SERVICES.map((s) => (
                  <li key={s.slug} className="text-sm">
                    <Link to={`/servicos/${s.slug}`} className="text-blue-700 font-semibold hover:underline">
                      {s.title}
                    </Link>
                    <span className="text-slate-600">: {s.slug === "desentupimento-de-esgoto" ? "Desobstrução de ramais e tubulações de esgoto em residências, condomínios e comércios." : s.shortDesc}</span>
                  </li>
                ))}
              </ul>
            </article>

            <nav id="guia-por-sintoma" aria-labelledby="guia-por-sintoma-titulo" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 scroll-mt-28">
              <h2 id="guia-por-sintoma-titulo" className="text-2xl font-bold text-slate-900 mb-3">Qual problema você percebeu?</h2>
              <p className="text-slate-700 leading-relaxed">Vá direto ao seu caso para entender o que observar, o que informar e quando avisar o condomínio ou a Sanepar.</p>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  ["#triagem-esgoto-curitiba", "Esgoto na rua ou voltando no imóvel"],
                  ["#entupimento-recorrente", "Entupimento que voltou após o serviço"],
                  ["#ralo-volta-ao-dar-descarga", "Ralo sobe ao dar descarga"],
                  ["#vaso-entupido", "Só o vaso sanitário entupiu"],
                  ["#ralo-transborda-na-chuva", "Ralo transborda durante a chuva"],
                  ["#pia-restaurante-entupida", "Pia da cozinha do restaurante entupida"]
                ].map(([href, label]) => (
                  <li key={href}><a href={href} className="flex min-h-[44px] items-center rounded-lg border border-slate-200 px-3 py-2 font-semibold text-blue-800 underline underline-offset-2 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">{label}</a></li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="guias-orcamento-urgencia-titulo" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 id="guias-orcamento-urgencia-titulo" className="text-2xl font-bold text-slate-900 mb-3">O próximo passo para o seu caso</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-700">
                <li className="rounded-lg border border-slate-200 px-4 py-2">
                  <Link to="/quanto-custa-desentupidora-curitiba" className="flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-2">Entenda o que muda no orçamento</Link>
                  <p className="pb-2">Veja quais informações sobre o imóvel ajudam a estimar o serviço.</p>
                </li>
                <li className="rounded-lg border border-slate-200 px-4 py-2">
                  <Link to="/desentupidora-urgente-curitiba" className="flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-2">Veja o que fazer em caso de urgência</Link>
                  <p className="pb-2">Se houver refluxo ou transbordamento, saiba o que informar ao pedir atendimento.</p>
                </li>
              </ul>
            </nav>

            <section aria-labelledby="triagem-esgoto-curitiba" className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <h2 id="triagem-esgoto-curitiba" className="text-2xl font-bold text-slate-900 mb-4 scroll-mt-28">Entupimento no imóvel ou problema na rua?</h2>
              <ul className="list-disc pl-5 space-y-3 text-slate-700 leading-relaxed">
                <li><strong>Pia, ralo ou vaso sem escoar:</strong> ao pedir uma avaliação, informe quais pontos foram afetados, quando começou e em qual bairro fica o imóvel.</li>
                <li><strong>Esgoto vazando na rua ou na calçada:</strong> comunique a <a href="https://www.sanepar.com.br/informe-um-problema" className="font-semibold text-blue-700 underline underline-offset-2">Sanepar pelo canal oficial</a>.</li>
                <li><strong>Esgoto voltando para dentro do imóvel:</strong> a Sanepar orienta solicitar vistoria pelo <a href="tel:08002000115" className="font-semibold text-blue-700 underline underline-offset-2">0800 200 0115</a>. O refluxo, sozinho, não indica onde está a obstrução.</li>
              </ul>
              <p className="mt-4 text-slate-700">Para tubulações do imóvel, veja como funciona o <Link to="/servicos/desentupimento-de-esgoto" className="font-semibold text-blue-700 underline underline-offset-2">desentupimento de esgoto da ADP</Link>.</p>
            </section>

            <section id="entupimento-recorrente" aria-labelledby="entupimento-recorrente-titulo" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 scroll-mt-28">
              <h2 id="entupimento-recorrente-titulo" className="text-2xl font-bold text-slate-900 mb-3">O entupimento voltou depois do serviço. O que informar?</h2>
              <p className="text-slate-700 mb-4 leading-relaxed">Diga quanto tempo passou até o problema voltar, se o mesmo ponto foi afetado e se algum outro ralo, pia ou vaso passou a escoar mal. Se tiver o orçamento ou a ordem de serviço anterior, confira qual trecho foi atendido. Isso ajuda na nova avaliação, mas não confirma a causa do retorno.</p>
              <ul className="list-disc pl-5 space-y-3 text-slate-700 leading-relaxed">
                <li><strong>Travou de novo ou está transbordando?</strong> Evite usar os pontos afetados e avise se o retorno atingiu outros ambientes ou unidades. Consulte o <Link to="/servicos/desentupimento-de-esgoto" className="font-semibold text-blue-700 underline underline-offset-2">atendimento de desentupimento de esgoto</Link>.</li>
                <li><strong>O problema vai e volta no mesmo trecho?</strong> Pergunte se vale avaliar com <Link to="/servicos/video-inspecao" className="font-semibold text-blue-700 underline underline-offset-2">vídeo inspeção da tubulação</Link>. A câmera não desentope o cano; ela ajuda a observar o trecho acessível, quando as condições permitem.</li>
              </ul>
            </section>

            <section id="ralo-volta-ao-dar-descarga" aria-labelledby="ralo-volta-descarga-titulo" className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 scroll-mt-28">
              <h2 id="ralo-volta-descarga-titulo" className="text-2xl font-bold text-slate-900 mb-3">A água sobe pelo ralo quando você dá descarga?</h2>
              <p className="text-slate-700 leading-relaxed">Quando a descarga faz a água subir em outro ponto, como o ralo do box ou da lavanderia, informe isso primeiro ao pedir ajuda. Essa ligação entre os sintomas é mais útil do que dizer apenas que um ralo entupiu, mas não mostra por si só onde está o bloqueio.</p>
              <ul className="list-disc pl-5 space-y-3 mt-4 text-slate-700 leading-relaxed">
                <li><strong>Em casa:</strong> diga qual vaso foi usado, por onde a água voltou e se outros banheiros foram afetados. Não repita a descarga para testar se já houve retorno.</li>
                <li><strong>Em prédio:</strong> avise o síndico ou a portaria e informe o andar. Se outro morador já relatou um problema, diga em qual unidade ocorreu; não é preciso pedir que façam testes.</li>
              </ul>
              <p className="mt-4 text-slate-700">Evite usar os pontos afetados até a avaliação. Para entender como é feita a triagem, veja o <Link to="/servicos/desentupimento-de-esgoto" className="font-semibold text-blue-700 underline underline-offset-2">serviço de desentupimento de esgoto</Link>.</p>
            </section>

            <section id="ralo-transborda-na-chuva" aria-labelledby="ralo-chuva-titulo" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 scroll-mt-28">
              <h2 id="ralo-chuva-titulo" className="text-2xl font-bold text-slate-900 mb-3">O ralo transborda só quando chove?</h2>
              <p className="text-slate-700 leading-relaxed">Se o retorno aparece durante a chuva, observe de um local seco se a água se acumula primeiro no quintal ou se volta por um ralo interno. Informe se o problema para quando a chuva passa e se a rua também alagou. Não abra caixas nem entre em área alagada para localizar a origem.</p>
              <ul className="list-disc pl-5 space-y-3 mt-4 text-slate-700 leading-relaxed">
                <li><strong>Só na área externa:</strong> ao pedir a avaliação, diga onde a água empoça e qual foi o primeiro ponto a transbordar. Informe se o ponto recebe água de calhas ou do piso, caso já saiba.</li>
                <li><strong>Também dentro do imóvel:</strong> informe quais ralos ou vasos foram afetados. Em condomínio, avise o síndico ou a portaria e diga se houve retorno em área comum ou em outras unidades.</li>
              </ul>
              <p className="mt-4 text-slate-700">A <a href="https://www.sanepar.com.br/noticias/sanepar-alerta-veja-o-que-fazer-para-evitar-transtornos-em-temporais" className="font-semibold text-blue-700 underline underline-offset-2">Sanepar orienta que a água da chuva siga por uma rede separada do esgoto</a>. A coincidência com o temporal não identifica o ponto do bloqueio. Se houver indícios de retorno de esgoto no imóvel, veja os sinais e como solicitar uma avaliação no <Link to="/servicos/desentupimento-de-esgoto" className="font-semibold text-blue-700 underline underline-offset-2">guia de desentupimento de esgoto</Link>.</p>
            </section>


            <section id="vaso-entupido" aria-labelledby="vaso-entupido-titulo" className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 scroll-mt-28">
              <h2 id="vaso-entupido-titulo" className="text-2xl font-bold text-slate-900 mb-3">Vaso sanitário entupido em Curitiba: o que fazer antes de chamar?</h2>
              <p className="text-slate-700 leading-relaxed mb-3">Se o nível da água subiu e não baixou normalmente, não dê outra descarga para testar. Observe apenas o que já aconteceu: a água ficou represada só no vaso ou também voltou pelo ralo do banheiro?</p>
              <ul className="list-disc pl-5 space-y-2 text-slate-700 leading-relaxed">
                <li><strong>Só o vaso:</strong> diga desde quando ele não escoa e se caiu algum objeto ou se usaram algum produto na tentativa de desentupir. Não acrescente outro produto nem tente retirar um objeto preso às cegas.</li>
                <li><strong>Mais de um ponto:</strong> informe se outros ralos ou vasos já estavam lentos. Em prédio, avise a portaria ou o síndico se o problema também atingiu outra unidade. Isso orienta a avaliação, mas não confirma o ponto do bloqueio.</li>
              </ul>
              <p className="mt-3 text-slate-700 leading-relaxed">Ao falar com a ADP, informe o bairro e se há risco de transbordar. Se a água já está voltando por outro ponto, veja <a href="#ralo-volta-ao-dar-descarga" className="font-semibold text-blue-800 underline underline-offset-2">o que relatar quando o ralo sobe ao dar descarga</a>.</p>
            </section>

            <section id="pia-restaurante-entupida" aria-labelledby="pia-restaurante-titulo" className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 scroll-mt-28">
              <h2 id="pia-restaurante-titulo" className="text-2xl font-bold text-slate-900 mb-3">Pia de restaurante entupida em Curitiba: o que informar?</h2>
              <p className="text-slate-700 leading-relaxed">Ao chamar uma desentupidora, diga se a água parou em uma pia ou se outras cubas e ralos da cozinha também ficaram lentos. A caixa de gordura é um dos pontos que podem precisar de avaliação, mas o sintoma sozinho não localiza o entupimento.</p>
              <ul className="list-disc pl-5 space-y-3 mt-4 text-slate-700 leading-relaxed">
                <li><strong>Antes da visita:</strong> informe o bairro, o horário em que o problema começou e se a cozinha precisa parar. Se souber, diga onde fica o acesso à caixa de gordura e quando foi a última limpeza.</li>
                <li><strong>Antes de aprovar:</strong> confirme se o orçamento cobre a desobstrução da tubulação, a limpeza da caixa ou as duas coisas. Evite usar a pia afetada se a água estiver voltando.</li>
              </ul>
              <p className="mt-4 text-slate-700">A <a href="https://www.curitiba.pr.gov.br/conteudo/perguntas-frequentes-sobre-esgoto/342" className="font-semibold text-blue-700 underline underline-offset-2">Prefeitura de Curitiba explica a função da caixa de gordura e a importância da limpeza periódica</a>. Para entender como a ADP avalia a rede do imóvel, consulte o <Link to="/servicos/desentupimento-de-esgoto" className="font-semibold text-blue-700 underline underline-offset-2">serviço de desentupimento de esgoto</Link>.</p>
            </section>
            {/* Comprehensive FAQ Section */}
            <section className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">
                Perguntas Frequentes sobre Desentupimento em Curitiba
              </h2>
              <div className="space-y-3">
                {curitibaFaqs.map((faq, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden">
                    <button 
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full text-left px-5 py-4 font-bold text-slate-800 flex justify-between items-center hover:bg-slate-50 transition"
                      aria-expanded={openFaq === index}
                    >
                      <span className="pr-4 text-base">{faq.q}</span>
                      <ChevronDown className={`transition-transform duration-200 text-blue-700 flex-shrink-0 ${openFaq === index ? 'rotate-180' : ''}`} />
                    </button>
                    {openFaq === index && (
                      <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <VideoCTA location="Curitiba" />

            {/* Bairros Section */}
            <section id="bairros-curitiba" className="pt-8 border-t-2 border-slate-900 scroll-mt-28" aria-labelledby="bairros-curitiba-titulo">
              <h2 id="bairros-curitiba-titulo" className="text-2xl font-bold text-slate-900 mb-3">
                Bairros Atendidos em Curitiba
              </h2>
              <p className="text-slate-600 mb-6 text-sm">
                A equipe atende a partir da base no CIC. Escolha seu bairro abaixo para ver as orientações locais ou consulte a área de cobertura se ele não estiver nesta seleção.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {[["CIC","cic"],["Batel","batel"],["Água Verde","agua-verde"],["Centro","centro"],["Portão","portao"],["Santa Felicidade","santa-felicidade"],["Boqueirão","boqueirao"],["Sítio Cercado","sitio-cercado"],["Uberaba","uberaba"],["Bacacheri","bacacheri"],["Pinheirinho","pinheirinho"],["Novo Mundo","novo-mundo"]].map(([b, slug]) => (
                  <Link key={slug} to={`/local/bairro/${slug}`} className="flex min-h-12 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm font-medium text-slate-900 underline underline-offset-2 hover:border-blue-700 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
                    <MapPin size={14} aria-hidden="true" className="text-blue-700 flex-shrink-0" /> {b}
                  </Link>
                ))}
              </div>
              <div className="mt-6">
                <Link to="/cobertura" className="text-blue-700 font-bold text-sm hover:underline inline-flex items-center gap-1">
                  <span>Ver bairros e cidades na área de cobertura</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-slate-900 text-white p-7 rounded-2xl shadow-md border border-slate-800 space-y-4">
                <span className="text-blue-400 block kicker font-semibold">
                  Central Curitiba
                </span>
                <h3 className="text-xl font-bold leading-tight">
                  Atendimento Técnico no Local
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                  Avaliação presencial para desentupimento de esgotos, pias, ralos e caça vazamentos em Curitiba.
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
                  Base: Rua Luiz Maltaca, 36, CIC, Curitiba - PR.
                </div>
              </div>

              <LeadForm />
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default CuritibaSEOPage;
