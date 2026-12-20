import React from 'react';
import { Link } from 'react-router-dom';
import * as reactHelmetAsync from 'react-helmet-async';
import { MessageCircle, Lightbulb, Droplets } from 'lucide-react';
import { EncanadorLocation, whatsappLinkWith } from '../lib/encanadorContent';
import { buildDesentMateria } from '../lib/desentupidoraContent';

const Helmet = (reactHelmetAsync as any).Helmet || (reactHelmetAsync as any).default?.Helmet || (reactHelmetAsync as any);
const BASE_URL = 'https://adpservicos.app.br';
const HERO_IMG = 'https://img.supremasite.com.br/adp/adp-desentupidora-equipe-fazendinha.jpg';

/** Mini matéria local da página de desentupidora (20/12/2026). */
const DesentupidoraMateria: React.FC<{ loc: EncanadorLocation; pagePath: string }> = ({ loc, pagePath }) => {
  const m = buildDesentMateria(loc);
  const wa = whatsappLinkWith(m.whatsappText);
  const place = loc.kind === 'bairro' ? `${loc.name}, Curitiba - PR` : loc.kind === 'cidade' ? `${loc.name} - PR` : `${loc.name}, ${loc.cityName} - PR`;
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: m.titulo,
    about: { '@type': 'Place', name: place },
    inLanguage: 'pt-BR',
    dateModified: '2026-12-20',
    author: { '@id': `${BASE_URL}/#organization` },
    publisher: { '@id': `${BASE_URL}/#organization` },
    mainEntityOfPage: `${BASE_URL}${pagePath}`,
    image: HERO_IMG,
    citation: m.fontes.map((f) => f.url),
  };
  return (
    <section aria-labelledby="materia-local" className="rounded-2xl bg-white border-2 border-slate-900 p-6 sm:p-8">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(article)}</script>
      </Helmet>
      <p className="text-sm font-bold uppercase tracking-wider text-[#c4161c]">Para quem mora {loc.kind === 'cidade' ? `em ${loc.name}` : `no ${loc.name}`}</p>
      <h2 id="materia-local" className="mt-2 font-display font-extrabold uppercase text-3xl sm:text-4xl leading-tight text-slate-900">{m.titulo}</h2>
      <figure className="mt-5">
        <img src={HERO_IMG} alt={`Imagem ilustrativa: equipe da ADP, desentupidora que atende ${place}`} width={800} height={450} loading="lazy" decoding="async" className="w-full aspect-[16/9] object-cover rounded-xl" />
        <figcaption className="mt-2 text-xs text-slate-500">Foto de arquivo da equipe da ADP. Imagem ilustrativa.</figcaption>
      </figure>
      {m.paragrafos.map((p, i) => (
        <p key={i} className={`mt-4 leading-relaxed text-slate-700 ${i === 0 ? 'text-xl text-slate-800' : 'text-lg'}`}>{p}</p>
      ))}
      {m.curiosidade && (
        <p className="mt-5 flex gap-3 rounded-xl bg-[#faf6ef] p-4 text-slate-800 leading-relaxed">
          <Lightbulb size={22} className="shrink-0 text-[#c4161c]" aria-hidden="true" />
          <span><strong>Curiosidade:</strong> {m.curiosidade}</span>
        </p>
      )}
      {m.encanadorPath && (
        <p className="mt-4 text-slate-700">
          <Link to={m.encanadorPath} className="font-bold text-[#c4161c] underline underline-offset-2">{m.encanadorLabel}</Link>
        </p>
      )}
      <h3 className="mt-7 flex items-center gap-2 font-bold text-xl text-slate-900"><Droplets size={20} className="text-[#c4161c]" aria-hidden="true" /> {m.dicasTitulo}</h3>
      <ul className="mt-3 grid sm:grid-cols-2 gap-3">
        {m.dicas.map((d) => <li key={d} className="rounded-lg bg-slate-50 border border-slate-200 p-4 text-slate-700 leading-relaxed">{d}</li>)}
      </ul>
      <div className="mt-7 rounded-xl bg-slate-900 p-5 text-white">
        <p className="text-lg font-bold">{m.vantagem.label}. Entupiu? Mande uma foto e diga o endereço.</p>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center justify-center gap-3 min-h-[52px] px-6 rounded-lg bg-[#1f9d55] hover:bg-[#178246] text-white text-lg font-bold transition">
          <MessageCircle size={20} aria-hidden="true" /> Chamar a ADP no WhatsApp
        </a>
      </div>
      {m.fontes.length > 0 && (
        <p className="mt-4 text-sm text-slate-500">
          Fontes:{' '}
          {m.fontes.map((f, i) => (
            <span key={f.url}><a href={f.url} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2">{f.label}</a>{i < m.fontes.length - 1 ? ' · ' : ''}</span>
          ))}
          . Texto escrito pela ADP a partir dessas fontes.
        </p>
      )}
    </section>
  );
};

export default DesentupidoraMateria;
