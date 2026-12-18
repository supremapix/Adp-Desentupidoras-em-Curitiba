import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { NEIGHBORHOODS, toSlug } from '../constants';
import { CONSOLIDATED_BAIRROS } from '../consolidations';

/**
 * Guia de desentupimento em Curitiba exibido na home.
 * Conteúdo trazido da antiga página /desentupidora-curitiba (agora 301 para a home),
 * para que uma única URL responda à busca "desentupidora em Curitiba".
 */
const OFFICIAL_BAIRROS = NEIGHBORHOODS
  .filter(n => !CONSOLIDATED_BAIRROS[toSlug(n)])
  .sort((a, b) => a.localeCompare(b, 'pt-BR'));

const CuritibaDesentupimentoGuia: React.FC = () => {
  return (
    <section aria-labelledby="guia-desentupidora-curitiba" className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
        <div>
          <h2 id="guia-desentupidora-curitiba" className="font-display font-extrabold uppercase text-4xl sm:text-5xl leading-none">Desentupidora em Curitiba: o que fazer em cada caso</h2>
          <p className="mt-5 text-lg text-slate-700 leading-relaxed max-w-3xl">
            A ADP atende desentupimento de pias, ralos, vasos sanitários, caixas de gordura e redes de esgoto em casas, comércios e condomínios de Curitiba, a partir da base no CIC. Antes de chamar, veja o que observar e o que informar para a equipe chegar preparada.
          </p>
        </div>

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

        <section id="bairros-curitiba" className="pt-8 border-t-2 border-slate-900 scroll-mt-28" aria-labelledby="bairros-curitiba-titulo">
          <h2 id="bairros-curitiba-titulo" className="text-2xl font-bold text-slate-900 mb-3">Bairros de Curitiba atendidos pela desentupidora</h2>
          <p className="text-slate-700 mb-6">
            A equipe sai da base no CIC. Escolha seu bairro para ver as orientações locais. Se ele não estiver na lista, confirme a disponibilidade pelo telefone ou WhatsApp.
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {OFFICIAL_BAIRROS.map(b => (
              <li key={b}>
                <Link to={`/local/bairro/${toSlug(b)}`} className="flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[15px] font-medium text-slate-900 underline underline-offset-2 hover:border-[#c4161c] hover:bg-red-50">
                  <MapPin size={14} aria-hidden="true" className="text-[#c4161c] shrink-0" /> {b}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Link to="/cobertura" className="font-bold text-[#c4161c] underline underline-offset-2">Ver cidades da Região Metropolitana atendidas</Link>
          </div>
        </section>
      </div>
    </section>
  );
};

export default CuritibaDesentupimentoGuia;
