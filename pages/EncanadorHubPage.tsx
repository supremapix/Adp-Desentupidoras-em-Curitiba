import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import EnhancedSEO from '../components/EnhancedSEO';
import { PHONE_LINK, PHONE_DISPLAY, WHATSAPP_DISPLAY } from '../constants';
import { getEncanadorLocations, whatsappLinkWith, ENCANADOR_HUB_PATH } from '../lib/encanadorContent';

const BASE_URL = 'https://adpservicos.app.br';

const EncanadorHubPage: React.FC = () => {
  const all = getEncanadorLocations();
  const bairros = all.filter((l) => l.kind === 'bairro');
  const regionais = new Map<string, typeof bairros>();
  for (const b of bairros) {
    const r = b.bairro!.regional && !b.bairro!.regional.includes('parte') ? b.bairro!.regional : 'Fazendinha/Portão e Santa Felicidade';
    regionais.set(r, [...(regionais.get(r) || []), b]);
  }
  const cidades = all.filter((l) => l.kind === 'cidade');
  const wa = whatsappLinkWith('Olá! Achei o site da ADP. Preciso de encanador. Meu bairro é: ');
  const schemaData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Encanador por bairro', item: `${BASE_URL}${ENCANADOR_HUB_PATH}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Encanador por bairro e cidade — ADP',
      itemListElement: [...bairros, ...cidades].map((l, i) => ({ '@type': 'ListItem', position: i + 1, url: `${BASE_URL}${l.path}`, name: `Encanador ${l.name}` })),
    },
  ];
  return (
    <div className="bg-[#faf6ef] text-slate-900">
      <EnhancedSEO
        title="Encanador por Bairro em Curitiba e Região | ADP"
        description="Encanador em todos os bairros de Curitiba e nas cidades da Região Metropolitana, com a história de cada lugar. Chame a ADP no WhatsApp (41) 98517-1966."
        canonicalPath={ENCANADOR_HUB_PATH}
        schemaData={schemaData}
      />
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-sm font-bold uppercase tracking-wider text-[#ffc629]">Curitiba e Região Metropolitana</p>
          <h1 className="mt-3 font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">Encanador no seu bairro</h1>
          <p className="mt-5 text-lg text-slate-300 max-w-2xl leading-relaxed">
            Escolha o seu bairro ou a sua cidade. Cada página conta um pouco da história do lugar e mostra como chamar a ADP para vazamento, entupimento ou conserto.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 min-h-[56px] px-6 rounded-lg bg-[#1f9d55] hover:bg-[#178246] text-white text-lg font-bold transition">
              <MessageCircle size={22} aria-hidden="true" /> WhatsApp {WHATSAPP_DISPLAY}
            </a>
            <a href={PHONE_LINK} className="inline-flex items-center justify-center gap-3 min-h-[56px] px-6 rounded-lg border-2 border-white/80 text-white hover:bg-white hover:text-slate-900 text-lg font-bold transition">
              <Phone size={20} aria-hidden="true" /> Ligar {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>
      <div className="faixa-obra h-3" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
        <section>
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl">Bairros de Curitiba, por regional</h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...regionais.entries()].sort((x, y) => x[0].localeCompare(y[0], 'pt-BR')).map(([r, list]) => (
              <div key={r}>
                <h3 className="font-bold text-lg border-b-2 border-slate-900 pb-1">Regional {r}</h3>
                <ul className="mt-3 space-y-1.5">
                  {list.sort((x, y) => x.name.localeCompare(y.name, 'pt-BR')).map((l) => (
                    <li key={l.path}><Link to={l.path} className="text-[#c4161c] font-semibold underline underline-offset-2">Encanador {l.name}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl">Cidades da Região Metropolitana</h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {cidades.sort((x, y) => x.name.localeCompare(y.name, 'pt-BR')).map((c) => {
              const sub = all.filter((l) => l.kind === 'rmc' && l.citySlug === c.slug);
              return (
                <div key={c.path}>
                  <h3 className="font-bold text-lg border-b-2 border-slate-900 pb-1"><Link to={c.path} className="underline underline-offset-2">Encanador {c.name}</Link></h3>
                  {sub.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-sm">
                      {sub.map((l) => <li key={l.path}><Link to={l.path} className="text-[#c4161c] underline underline-offset-2">{l.name}</Link></li>)}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default EncanadorHubPage;
