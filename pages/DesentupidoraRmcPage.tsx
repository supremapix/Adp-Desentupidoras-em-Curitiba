import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ChevronDown, ExternalLink } from 'lucide-react';
import EnhancedSEO from '../components/EnhancedSEO';
import DesentupidoraMateria from '../components/DesentupidoraMateria';
import { PHONE_LINK, PHONE_DISPLAY, WHATSAPP_DISPLAY, SERVICES } from '../constants';
import { EncanadorLocation, getEncanadorLocations, whatsappLinkWith, hashStr } from '../lib/encanadorContent';
import { buildDesentMateria } from '../lib/desentupidoraContent';

const BASE_URL = 'https://adpservicos.app.br';

/** Página de desentupidora para bairros da RMC sem página própria anterior (2026-12-20). */
const DesentupidoraRmcPage: React.FC<{ loc: EncanadorLocation }> = ({ loc }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const m = buildDesentMateria(loc);
  const c = loc.cidade!;
  const inv = loc.inventory!;
  const l = loc.locality!;
  const path = `/local/cidade/${loc.citySlug}/${loc.slug}`;
  const cityPath = `/local/cidade/${loc.citySlug}`;
  const wa = whatsappLinkWith(m.whatsappText);
  const same = getEncanadorLocations().filter((x) => x.kind === 'rmc' && x.citySlug === loc.citySlug);
  const i = same.findIndex((x) => x.path === loc.path);
  const outros: EncanadorLocation[] = [];
  for (let k = 1; k <= Math.min(6, same.length - 1); k++) outros.push(same[(i + k * 2) % same.length]);
  const outrosUnicos = outros.filter((x, n, a) => x.path !== loc.path && a.findIndex((y) => y.path === x.path) === n);
  const faqVar = hashStr('dfaq-' + path) % 2;
  const faqs = [
    { q: `A ADP faz desentupimento no ${l.name}, em ${c.name}?`, a: `Sim. ${c.name} está na área atendida pela ADP, e o ${l.name} fica dentro do município. A equipe sai da base no CIC, em Curitiba; data e horário são combinados no contato. A ADP não tem filial em ${c.name}.` },
    faqVar === 0
      ? { q: `Precisa quebrar o piso para desentupir no ${l.name}?`, a: 'Na maioria dos casos, não. O desentupimento é feito pelos acessos que já existem, como ralos, vasos e caixas de inspeção, com máquina rotativa ou hidrojateamento. Se a avaliação mostrar cano rompido, a equipe explica antes de qualquer abertura.' }
      : { q: `Quanto custa desentupir no ${l.name}?`, a: 'Depende do ponto entupido, do acesso e do método. O técnico avalia no local e informa o valor antes de começar. Pergunte no contato se há custo de deslocamento até a sua localidade.' },
    { q: `O que informar ao chamar desentupidora no ${l.name}?`, a: `Município (${c.name}), bairro, rua com número, um ponto de referência e o que está entupido. Uma foto pelo WhatsApp ajuda na conversa inicial.` },
  ];
  const schemaData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Cobertura', item: `${BASE_URL}/cobertura` },
        { '@type': 'ListItem', position: 3, name: c.name, item: `${BASE_URL}${cityPath}` },
        { '@type': 'ListItem', position: 4, name: l.name, item: `${BASE_URL}${path}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Desentupidora — ${l.name}, ${c.name} - PR`,
      serviceType: 'Desentupimento de esgoto, pia, ralo e vaso; limpeza de fossa e caixa de gordura',
      provider: { '@id': `${BASE_URL}/#organization` },
      areaServed: { '@type': 'Place', name: `${l.name}, ${c.name} - PR`, containedInPlace: { '@type': 'City', name: c.name } },
      url: `${BASE_URL}${path}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
  return (
    <div className="bg-[#faf6ef] text-slate-900">
      <EnhancedSEO title={m.title} description={`Desentupidora no ${l.name}, em ${c.name}: ${m.vantagem.label.charAt(0).toLowerCase() + m.vantagem.label.slice(1)}. Pia, ralo, vaso, esgoto e fossa. Chame a ADP no WhatsApp (41) 98517-1966.`} canonicalPath={path} schemaData={schemaData} />
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
          <nav aria-label="Trilha de navegação" className="text-sm text-slate-300">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li><Link to="/" className="hover:text-white hover:underline">Início</Link></li><li aria-hidden="true">/</li>
              <li><Link to="/cobertura" className="hover:text-white hover:underline">Cobertura</Link></li><li aria-hidden="true">/</li>
              <li><Link to={cityPath} className="hover:text-white hover:underline">{c.name}</Link></li><li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white font-semibold">{l.name}</li>
            </ol>
          </nav>
          <p className="mt-6 text-sm font-bold uppercase tracking-wider text-[#ffc629]">{l.name} · {c.name} · Região Metropolitana</p>
          <h1 className="mt-3 font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">{m.h1}</h1>
          <p className="mt-5 text-lg text-slate-300 max-w-2xl leading-relaxed">Pia, ralo, vaso sanitário, esgoto, caixa de gordura ou fossa no {l.name}: a ADP avalia no local e informa o valor antes de começar.</p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 min-h-[56px] px-6 rounded-lg bg-[#1f9d55] hover:bg-[#178246] text-white text-lg font-bold transition"><MessageCircle size={22} aria-hidden="true" /> WhatsApp {WHATSAPP_DISPLAY}</a>
            <a href={PHONE_LINK} className="inline-flex items-center justify-center gap-3 min-h-[56px] px-6 rounded-lg border-2 border-white/80 text-white hover:bg-white hover:text-slate-900 text-lg font-bold transition"><Phone size={20} aria-hidden="true" /> Ligar {PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>
      <div className="faixa-obra h-3" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid lg:grid-cols-12 gap-12">
        <main className="lg:col-span-8 space-y-14">
          <DesentupidoraMateria loc={loc} pagePath={path} />
          <section>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl">Dados do {l.name}</h2>
            <dl className="mt-6 border-t-2 border-slate-900">
              <div className="grid sm:grid-cols-[220px_1fr] gap-1 sm:gap-6 py-3 border-b border-slate-300"><dt className="font-semibold">Município</dt><dd className="text-slate-700">{c.name} (PR)</dd></div>
              <div className="grid sm:grid-cols-[220px_1fr] gap-1 sm:gap-6 py-3 border-b border-slate-300"><dt className="font-semibold">Classificação</dt><dd className="text-slate-700"><a href={inv.sourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1 underline underline-offset-2">{l.classification}, segundo {inv.sourceLabel} <ExternalLink size={14} aria-hidden="true" /></a></dd></div>
              <div className="grid sm:grid-cols-[220px_1fr] gap-1 sm:gap-6 py-3 border-b border-slate-300"><dt className="font-semibold">Base da ADP</dt><dd className="text-slate-700">Rua Luiz Maltaca, 36, CIC, Curitiba ({c.kmCic.toLocaleString('pt-BR')} km em linha reta da sede de {c.name})</dd></div>
            </dl>
          </section>
          <section>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl">O que a ADP desentope</h2>
            <ul className="mt-5 grid sm:grid-cols-2 gap-3">
              {SERVICES.map((sv) => <li key={sv.slug}><Link to={`/servicos/${sv.slug}`} className="block rounded-lg bg-white border border-slate-200 p-4 hover:border-[#c4161c]"><span className="font-bold">{sv.title}</span><span className="block mt-1 text-sm text-slate-600">{sv.shortDesc}</span></Link></li>)}
            </ul>
          </section>
          <section>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl">Perguntas frequentes</h2>
            <div className="mt-6 border-t-2 border-slate-900">
              {faqs.map((f, n) => (
                <div key={f.q} className="border-b border-slate-300">
                  <button type="button" onClick={() => setOpenFaq(openFaq === n ? null : n)} aria-expanded={openFaq === n} className="w-full flex items-center justify-between gap-4 py-4 text-left text-lg font-bold">{f.q}<ChevronDown size={20} aria-hidden="true" className={`shrink-0 transition ${openFaq === n ? 'rotate-180' : ''}`} /></button>
                  <div className={openFaq === n ? 'pb-5 text-slate-700 leading-relaxed' : 'sr-only'}>{f.a}</div>
                </div>
              ))}
            </div>
          </section>
        </main>
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 space-y-8">
            <div className="rounded-2xl border-2 border-slate-900 bg-white p-6">
              <p className="font-display font-extrabold uppercase text-2xl leading-tight">Desentupidora {l.name}</p>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center gap-3 min-h-[52px] rounded-lg bg-[#1f9d55] text-white font-bold"><MessageCircle size={20} aria-hidden="true" /> WhatsApp</a>
              <a href={PHONE_LINK} className="mt-3 flex items-center justify-center gap-3 min-h-[52px] rounded-lg border-2 border-slate-900 font-bold"><Phone size={18} aria-hidden="true" /> {PHONE_DISPLAY}</a>
            </div>
            <nav aria-label={`Outros bairros de ${c.name}`} className="rounded-2xl bg-white border border-slate-200 p-6">
              <p className="font-bold text-lg">Outros lugares de {c.name}</p>
              <ul className="mt-3 space-y-2">
                {outrosUnicos.map((o) => <li key={o.path}><Link to={`/local/cidade/${o.citySlug}/${o.slug}`} className="text-[#c4161c] font-semibold underline underline-offset-2">Desentupidora {o.name}</Link></li>)}
              </ul>
              <Link to={cityPath} className="mt-4 inline-block text-sm font-bold underline underline-offset-2">Desentupidora {c.name}</Link>
            </nav>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default DesentupidoraRmcPage;
