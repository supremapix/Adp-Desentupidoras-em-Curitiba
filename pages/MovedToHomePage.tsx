import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as reactHelmetAsync from 'react-helmet-async';
import EnhancedSEO from '../components/EnhancedSEO';

const Helmet = (reactHelmetAsync as any).Helmet || (reactHelmetAsync as any).default?.Helmet || (reactHelmetAsync as any);

/**
 * A antiga /desentupidora-curitiba foi unificada na home (2026-12-18).
 * Na Vercel o "redirects" do vercel.json não é aplicado junto com "routes",
 * então segue o mesmo padrão das páginas consolidadas: noindex, canonical
 * para a home, meta refresh e redirecionamento no navegador.
 */
const MovedToHomePage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') window.location.replace('/');
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen py-24 text-center px-4">
      <EnhancedSEO
        title="Desentupidora em Curitiba | ADP Serviços Hidráulicos"
        description="Esta página agora faz parte da página inicial da ADP. Você está sendo redirecionado."
        canonicalPath="/"
        noindex={true}
      />
      <Helmet>
        <meta httpEquiv="refresh" content="0; url=/" />
      </Helmet>
      <div className="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <h1 className="text-gray-900 mb-2 font-display font-extrabold uppercase text-4xl leading-[0.95]">Redirecionando...</h1>
        <p className="text-gray-600 mb-6">O guia de desentupidora em Curitiba agora está na página inicial.</p>
        <Link to="/" className="inline-block bg-[#c4161c] text-white px-6 py-3 rounded-xl font-bold">Ir para a página inicial</Link>
      </div>
    </div>
  );
};

export default MovedToHomePage;
