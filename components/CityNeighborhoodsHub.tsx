import React, {useState} from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { getCityInventory, qualifiedPathsFor } from '../data/metroNeighborhoods';
import { getEncanadorLocations } from '../lib/encanadorContent';

/**
 * Lista todos os bairros/localidades inventariados de um município.
 * Só cria link para páginas efetivamente implementadas (QUALIFIED_PAGES).
 */
const CityNeighborhoodsHub: React.FC<{ citySlug?: string }> = ({ citySlug }) => {
  const [query,setQuery]=useState('');
  const normalize=(v:string)=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const inv = getCityInventory(citySlug);
  if (!inv) return null;
  const withPage = new Set([
    ...qualifiedPathsFor(inv.citySlug),
    ...getEncanadorLocations().filter((l) => l.kind === 'rmc' && l.citySlug === inv.citySlug).map((l) => l.slug),
  ]);
  const groups = Array.from(new Set(inv.localities.map((l) => l.classification)));
  const order = ['distrito', 'bairro urbano', 'bairro', 'bairro rural', 'povoado', 'localidade'];
  groups.sort((a, b) => order.indexOf(a) - order.indexOf(b));
  const label = (c: string) =>
    c === 'bairro urbano'
      ? 'Bairros urbanos'
      : c === 'bairro rural'
      ? 'Bairros rurais'
      : c === 'distrito'
      ? 'Distritos (além da sede)'
      : c === 'povoado'
      ? 'Povoados'
      : c === 'localidade'
      ? 'Outras localidades citadas em fontes oficiais'
      : 'Bairros';

  return (
    <section aria-labelledby="bairros-municipio" className="pt-8 border-t-2 border-slate-900">
      <h2 id="bairros-municipio" className="font-display font-extrabold uppercase text-3xl sm:text-4xl">
        {inv.completeness === 'completo' ? `Bairros de ${inv.city} atendidos` : `Bairros e localidades de ${inv.city}`}
      </h2>
      <p className="mt-3 text-slate-700 leading-relaxed">
        {inv.city} faz parte da área de cobertura da ADP. {inv.completeness === 'completo' ? 'A lista abaixo segue a fonte municipal indicada.' : 'A lista abaixo é parcial: reúne os nomes encontrados nas fontes indicadas. Se o seu bairro não aparece, informe o endereço para consultar a disponibilidade.'} Os nomes destacados têm página própria com orientações; para os demais, basta chamar e informar o endereço completo.
      </p>
      <label className="adp-local-search">Encontrar bairro ou localidade<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Digite o nome, com ou sem acento" /></label>
      <p role="status" className="text-sm mt-2">{inv.localities.filter(l=>normalize(l.name+' '+(l.aliases||[]).join(' ')).includes(normalize(query))).length} nomes encontrados na lista de {inv.city}.</p>
      {groups.filter(g=>inv.localities.some(l=>l.classification===g&&normalize(l.name+' '+(l.aliases||[]).join(' ')).includes(normalize(query)))).map((g) => (
        <div key={g} className="mt-6">
          <h3 className="font-display font-bold uppercase text-xl">{label(g)}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {inv.localities
              .filter((l) => l.classification === g && normalize(l.name+' '+(l.aliases||[]).join(' ')).includes(normalize(query)))
              .map((l) =>
                withPage.has(l.slug) ? (
                  <li key={l.slug}>
                    <Link
                      to={`/local/cidade/${inv.citySlug}/${l.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-[#c4161c] text-white font-semibold hover:bg-[#a11218] transition"
                    >
                      {l.name} <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </li>
                ) : (
                  <li key={l.slug} className="px-3 py-2 rounded-md border border-slate-300 bg-white text-slate-800">
                    {l.name}
                  </li>
                )
              )}
          </ul>
        </div>
      ))}
      <p className="mt-6 text-sm text-slate-600">
        Fonte territorial:{' '}
        <a href={inv.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-[#c4161c]">
          {inv.sourceLabel} <ExternalLink size={12} aria-hidden="true" />
        </a>
        {inv.completeness === 'parcial' ? ' — lista parcial.' : ' — cobertura da lista conforme o documento de origem, não uma atualização cadastral em tempo real.'}
        {inv.extraSources?.map((src) => (
          <span key={src.url}>
            {' · '}
            <a href={src.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#c4161c]">{src.label}</a>
          </span>
        ))}
      </p>
    </section>
  );
};

export default CityNeighborhoodsHub;
