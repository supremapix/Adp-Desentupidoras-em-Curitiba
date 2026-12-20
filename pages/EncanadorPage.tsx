import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Phone, MessageCircle, ChevronDown, ExternalLink, Lightbulb, MapPin } from 'lucide-react';
import EnhancedSEO from '../components/EnhancedSEO';
import NotFound from './NotFound';
import { PHONE_LINK, PHONE_DISPLAY, WHATSAPP_DISPLAY } from '../constants';
import {
  findEncanadorLocation,
  buildEncanadorContent,
  desentupidoraPathFor,
  getEncanadorLocations,
  homonymsOf,
  whatsappLinkWith,
  ENCANADOR_HUB_PATH,
  EncanadorLocation,
} from '../lib/encanadorContent';

const BASE_URL = 'https://adpservicos.app.br';
const HERO_IMG = 'https://img.supremasite.com.br/adp/adp-desentupidora-equipe-fazendinha.jpg';

function relatedFor(loc: EncanadorLocation): { label: string; path: string }[] {
  const all = getEncanadorLocations();
  if (loc.kind === 'bairro') {
    return loc.bairro!.vizinhos
      .map((v) => all.find((l) => l.kind === 'bairro' && l.slug === v.slug))
      .filter(Boolean)
      .map((l) => ({ label: `Encanador ${l!.name}`, path: l!.path }));
  }
  if (loc.kind === 'cidade') {
    return all.filter((l) => l.kind === 'rmc' && l.citySlug === loc.slug).map((l) => ({ label: `Encanador ${l.name}`, path: l.path }));
  }
  const same = all.filter((l) => l.kind === 'rmc' && l.citySlug === loc.citySlug);
  const i = same.findIndex((l) => l.path === loc.path);
  const out: EncanadorLocation[] = [];
  for (let k = 1; k <= Math.min(6, same.length - 1); k++) out.push(same[(i + k) % same.length]);
  return out.map((l) => ({ label: `Encanador ${l.name}`, path: l.path }));
}

const EncanadorPage: React.FC = () => {
  const { a, b } = useParams<{ a: string; b?: string }>();
  const loc = findEncanadorLocation(a, b);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  if (!loc) return <NotFound />;

  const ct = buildEncanadorContent(loc);
  const wa = whatsappLinkWith(ct.whatsappText);
  const desentupidora = desentupidoraPathFor(loc);
  const related = relatedFor(loc);
  const homs = homonymsOf(loc);
  const placeName = loc.kind === 'bairro' ? `${loc.name}, Curitiba - PR` : loc.kind === 'cidade' ? `${loc.name} - PR` : `${loc.name}, ${loc.cityName} - PR`;

  const crumbs = [
    { name: 'Início', path: '/' },
    { name: 'Encanador por bairro', path: ENCANADOR_HUB_PATH },
    ...(loc.kind === 'rmc' ? [{ name: loc.cityName, path: `${ENCANADOR_HUB_PATH}/${loc.citySlug}` }] : []),
    { name: loc.name, path: loc.path },
  ];

  const schemaData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${BASE_URL}${c.path === '/' ? '/' : c.path}` })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${BASE_URL}${loc.path}#servico`,
      name: `Encanador — ${placeName}`,
      serviceType: 'Encanador: vazamentos, caça-vazamento, entupimentos e consertos hidráulicos',
      provider: { '@id': `${BASE_URL}/#organization` },
      areaServed: {
        '@type': 'Place',
        name: placeName,
        ...(loc.kind === 'bairro' ? { geo: { '@type': 'GeoCoordinates', latitude: loc.bairro!.lat, longitude: loc.bairro!.lon } } : {}),
        containedInPlace: { '@type': 'City', name: loc.kind === 'cidade' ? loc.name : loc.cityName },
      },
      availableChannel: [
        { '@type': 'ServiceChannel', serviceUrl: wa, name: 'WhatsApp' },
        { '@type': 'ServiceChannel', servicePhone: { '@type': 'ContactPoint', telephone: '+554133451194', contactType: 'customer service' } },
      ],
      url: `${BASE_URL}${loc.path}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: ct.materiaTitulo,
      about: { '@type': 'Place', name: placeName },
      inLanguage: 'pt-BR',
      dateModified: '2026-12-20',
      author: { '@id': `${BASE_URL}/#organization` },
      publisher: { '@id': `${BASE_URL}/#organization` },
      mainEntityOfPage: `${BASE_URL}${loc.path}`,
      citation: ct.fontes.map((f) => f.url),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: ct.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  const CtaButtons: React.FC<{ dark?: boolean }> = ({ dark }) => (
    <div className="flex flex-col sm:flex-row gap-3">
      <a href={wa} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-3 min-h-[56px] px-6 rounded-lg bg-[#1f9d55] hover:bg-[#178246] text-white text-lg font-bold transition">
        <MessageCircle size={22} aria-hidden="true" /> Chamar no WhatsApp {WHATSAPP_DISPLAY}
      </a>
      <a href={PHONE_LINK}
        className={`inline-flex items-center justify-center gap-3 min-h-[56px] px-6 rounded-lg border-2 text-lg font-bold transition ${dark ? 'border-white/80 text-white hover:bg-white hover:text-slate-900' : 'border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white'}`}>
        <Phone size={20} aria-hidden="true" /> Ligar {PHONE_DISPLAY}
      </a>
    </div>
  );

  return (
    <div className="bg-[#faf6ef] text-slate-900">
      <EnhancedSEO title={ct.title} description={ct.description} canonicalPath={loc.path} schemaData={schemaData} />

      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Trilha de navegação" className="text-sm text-slate-300">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                {crumbs.map((c, i) => (
                  <React.Fragment key={c.path}>
                    {i > 0 && <li aria-hidden="true">/</li>}
                    <li>{i < crumbs.length - 1 ? <Link to={c.path} className="hover:text-white hover:underline underline-offset-2">{c.name}</Link> : <span aria-current="page" className="text-white font-semibold">{c.name}</span>}</li>
                  </React.Fragment>
                ))}
              </ol>
            </nav>
            <p className="mt-6 text-sm font-bold uppercase tracking-wider text-[#ffc629]">{ct.kicker}</p>
            <h1 className="mt-3 font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">{ct.h1}</h1>
            <p className="mt-5 text-lg text-slate-300 max-w-2xl leading-relaxed">{ct.dek}</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold"><MapPin size={16} aria-hidden="true" /> {ct.vantagem.label}</p>
            <div className="mt-7"><CtaButtons dark /></div>
          </div>
          <figure className="lg:col-span-5">
            <img src={HERO_IMG} alt={ct.imageAlt} width={800} height={600} loading="eager" decoding="async"
              className="w-full aspect-[4/3] object-cover rounded-xl border-4 border-white/10" />
            <figcaption className="mt-2 text-xs text-slate-400">Foto de arquivo da equipe da ADP. Imagem ilustrativa.</figcaption>
          </figure>
        </div>
      </section>
      <div className="faixa-obra h-3" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid lg:grid-cols-12 gap-12">
        <main className="lg:col-span-8 space-y-14">
          <article>
            <p className="text-sm font-bold uppercase tracking-wider text-[#c4161c]">História do lugar</p>
            <h2 className="mt-2 font-display font-extrabold uppercase text-3xl sm:text-4xl leading-tight">{ct.materiaTitulo}</h2>
            {ct.materia.map((p, i) => (
              <p key={i} className={`mt-4 leading-relaxed text-slate-700 ${i === 0 ? 'text-xl text-slate-800' : 'text-lg'}`}>{p}</p>
            ))}
            {ct.curiosidades.length > 0 && (
              <aside className="mt-8 rounded-xl border-2 border-slate-900 bg-white p-6">
                <h3 className="flex items-center gap-2 font-bold text-xl"><Lightbulb size={22} className="text-[#c4161c]" aria-hidden="true" /> Você sabia?</h3>
                <ul className="mt-4 space-y-3">
                  {ct.curiosidades.map((c, i) => (
                    <li key={i} className="flex gap-3 text-slate-700 leading-relaxed"><span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#ffc629]" />{c}</li>
                  ))}
                </ul>
              </aside>
            )}
            <p className="mt-5 text-sm text-slate-500">
              Fontes:{' '}
              {ct.fontes.map((f, i) => (
                <span key={f.url}>
                  <a href={f.url} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 hover:text-[#c4161c]">{f.label}</a>
                  {i < ct.fontes.length - 1 ? ' · ' : ''}
                </span>
              ))}
              . Texto escrito pela ADP a partir dessas fontes.
            </p>
          </article>

          <section>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl">{loc.kind === 'bairro' ? `O ${loc.name} em números` : loc.kind === 'cidade' ? `${loc.name} em números` : `Dados do ${loc.name}`}</h2>
            <dl className="mt-6 border-t-2 border-slate-900">
              {ct.numeros.map((n) => (
                <div key={n.label} className="grid sm:grid-cols-[240px_1fr] gap-1 sm:gap-6 py-3 border-b border-slate-300">
                  <dt className="font-semibold text-slate-900">{n.label}</dt>
                  <dd className="text-slate-700">
                    {n.href ? <a href={n.href} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-[#c4161c]">{n.value} <ExternalLink size={14} aria-hidden="true" /></a> : n.value}
                  </dd>
                </div>
              ))}
            </dl>
            {homs.length > 0 && (
              <p className="mt-4 text-slate-700">Outros lugares com o mesmo nome:{' '}
                {homs.map((h, i) => <span key={h.path}><Link to={h.path} className="font-semibold text-[#c4161c] underline underline-offset-2">{h.name}{h.kind === 'rmc' ? `, ${h.cityName}` : ', Curitiba'}</Link>{i < homs.length - 1 ? ' · ' : ''}</span>)}
              </p>
            )}
          </section>

          <section>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl leading-tight">{ct.perfil.titulo}</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">{ct.perfil.intro}</p>
            <ul className="mt-5 grid sm:grid-cols-2 gap-3">
              {ct.perfil.itens.map((it) => (
                <li key={it} className="rounded-lg bg-white border border-slate-200 p-4 text-slate-700 leading-relaxed">{it}</li>
              ))}
            </ul>
            <p className="mt-5 text-lg leading-relaxed text-slate-700">{ct.vantagemTexto}</p>
            <p className="mt-4 text-slate-700">
              Guias que ajudam: <Link className="font-semibold text-[#c4161c] underline underline-offset-2" to="/caca-vazamentos-em-curitiba">caça-vazamento</Link> ·{' '}
              <Link className="font-semibold text-[#c4161c] underline underline-offset-2" to="/vaso-sanitario-entupido-curitiba">vaso entupido</Link> ·{' '}
              <Link className="font-semibold text-[#c4161c] underline underline-offset-2" to="/pia-entupida-curitiba">pia entupida</Link> ·{' '}
              <Link className="font-semibold text-[#c4161c] underline underline-offset-2" to="/encanador-24h-curitiba">encanador 24h</Link>
            </p>
          </section>

          <section className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8">
            <p className="text-xl sm:text-2xl font-bold leading-snug">{ct.ctaMeio}</p>
            <div className="mt-6"><CtaButtons dark /></div>
          </section>

          <section>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl">Como chamar a ADP</h2>
            <ol className="mt-6 space-y-4">
              {ct.passos.map((p, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ffc629] font-display font-extrabold text-xl text-slate-900">{i + 1}</span>
                  <p className="pt-1.5 text-lg leading-relaxed text-slate-700">{p}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl">Perguntas de quem mora {loc.kind === 'bairro' ? `no ${loc.name}` : loc.kind === 'cidade' ? `em ${loc.name}` : `no ${loc.name}`}</h2>
            <div className="mt-6 border-t-2 border-slate-900">
              {ct.faqs.map((f, i) => (
                <div key={f.q} className="border-b border-slate-300">
                  <button type="button" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}
                    className="w-full flex items-center justify-between gap-4 py-4 text-left text-lg font-bold">
                    {f.q}<ChevronDown size={20} aria-hidden="true" className={`shrink-0 transition ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={openFaq === i ? 'pb-5 text-slate-700 leading-relaxed' : 'sr-only'}>{f.a}</div>
                </div>
              ))}
            </div>
          </section>
        </main>

        <aside className="lg:col-span-4 space-y-8">
          <div className="lg:sticky lg:top-24 space-y-8">
            <div className="rounded-2xl border-2 border-slate-900 bg-white p-6">
              <p className="font-display font-extrabold uppercase text-2xl leading-tight">Encanador {loc.kind === 'rmc' ? `${loc.name}, ${loc.cityName}` : loc.name}</p>
              <p className="mt-2 text-slate-700">Base: Rua Luiz Maltaca, 36, CIC, Curitiba.</p>
              <div className="mt-5 [&_a]:w-full [&>div]:flex-col"><CtaButtons /></div>
            </div>
            {desentupidora && (
              <div className="rounded-2xl bg-[#ffc629] p-6">
                <p className="font-bold text-lg">Entupimento de esgoto, pia ou vaso?</p>
                <Link to={desentupidora} className="mt-2 inline-block font-bold underline underline-offset-2">Desentupidora {loc.kind === 'rmc' ? (desentupidora.split('/').length > 4 ? loc.name : loc.cityName) : loc.name}</Link>
              </div>
            )}
            {related.length > 0 && (
              <nav aria-label="Encanador em lugares próximos" className="rounded-2xl bg-white border border-slate-200 p-6">
                <p className="font-bold text-lg">{loc.kind === 'cidade' ? `Bairros de ${loc.name}` : 'Perto daqui'}</p>
                <ul className="mt-3 space-y-2">
                  {related.map((r) => <li key={r.path}><Link to={r.path} className="text-[#c4161c] font-semibold underline underline-offset-2">{r.label}</Link></li>)}
                </ul>
                <Link to={ENCANADOR_HUB_PATH} className="mt-4 inline-block text-sm font-bold underline underline-offset-2">Todos os bairros e cidades</Link>
              </nav>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default EncanadorPage;
