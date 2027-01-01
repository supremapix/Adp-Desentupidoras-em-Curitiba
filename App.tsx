import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MovedToHomePage from './pages/MovedToHomePage';
import Layout from './components/Layout';
import Home from './pages/Home';
import LocationPage from './pages/LocationPage';
import MetroNeighborhoodPage from './pages/MetroNeighborhoodPage';
import SupremaPage from './pages/SupremaPage';
import ServicePage from './pages/ServicePage';
import HowItWorksPage from './pages/HowItWorksPage';
import CoveragePage from './pages/CoveragePage';
import FaqPage from './pages/FaqPage';
import SitemapPage from './pages/SitemapPage';
import SanitationHistory, { SANITATION_PATH } from './pages/SanitationHistory';
import { DesentupidoraPertoDeMim, Encanador24hCuritiba, QuantoCustaDesentupidora, DesentupidoraUrgenteCuritiba, Desentupidora24HorasCuritiba, EncanadorPertoDeMimCuritiba, EncanadoresCuritiba, CacaVazamentosCuritiba, LimpezaCaixaDaguaCuritiba, MauCheiroEsgotoCuritiba, LimpezaFossaCuritiba, HidrojateamentoCuritiba, VasoEntupidoCuritiba, PiaEntupidaCuritiba, RaloEntupidoCuritiba, DesentupimentoEsgotoCuritiba, VideoInspecaoCuritiba, EncanadorUrgenteCuritiba, DesentupidoraHojeCuritiba, LimpezaCaixaGorduraCuritiba, VazamentoAguaCuritiba, DesentupidoraCondominioCuritiba, DesentupidoraCicCuritiba, Encanador24HorasCuritiba, DesentupidoraSjp, EncanadorSjp, DesentupidoraPinhais, EncanadorPinhais, DesentupidoraColombo, EncanadorColombo, DesentupidoraAraucaria, EncanadorAraucaria, DesentupidoraFazendaRioGrande, EncanadorFazendaRioGrande, DesentupidoraCampoLargo, EncanadorCampoLargo, DesentupidoraQuatroBarras, EncanadorQuatroBarras, DesentupidoraPiraquara, EncanadorPiraquara } from './pages/HubPage';
import NotFound from './pages/NotFound';
import EncanadorPage from './pages/EncanadorPage';
import EncanadorHubPage from './pages/EncanadorHubPage';

export const AppRoutes: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/desentupidora-curitiba" element={<MovedToHomePage />} />
        <Route path="/desentupidora-perto-de-mim" element={<DesentupidoraPertoDeMim />} />
        <Route path="/encanador-24h-curitiba" element={<Encanador24hCuritiba />} />
        <Route path="/quanto-custa-desentupidora-curitiba" element={<QuantoCustaDesentupidora />} />
        <Route path="/desentupidora-urgente-curitiba" element={<DesentupidoraUrgenteCuritiba />} />
        <Route path="/desentupidora-24-horas-curitiba" element={<Desentupidora24HorasCuritiba />} />
        <Route path="/encanador-perto-de-mim-curitiba" element={<EncanadorPertoDeMimCuritiba />} />
        <Route path="/encanadores-em-curitiba" element={<EncanadoresCuritiba />} />
        <Route path="/caca-vazamentos-em-curitiba" element={<CacaVazamentosCuritiba />} />
        <Route path="/limpeza-de-caixa-dagua-em-curitiba" element={<LimpezaCaixaDaguaCuritiba />} />
        <Route path="/mau-cheiro-de-esgoto-em-curitiba" element={<MauCheiroEsgotoCuritiba />} />
        <Route path="/limpeza-de-fossa-em-curitiba" element={<LimpezaFossaCuritiba />} />
        <Route path="/hidrojateamento-em-curitiba" element={<HidrojateamentoCuritiba />} />
        <Route path="/vaso-sanitario-entupido-curitiba" element={<VasoEntupidoCuritiba />} />
        <Route path="/pia-entupida-curitiba" element={<PiaEntupidaCuritiba />} />
        <Route path="/ralo-entupido-curitiba" element={<RaloEntupidoCuritiba />} />
        <Route path="/desentupimento-de-esgoto-em-curitiba" element={<DesentupimentoEsgotoCuritiba />} />
        <Route path="/video-inspecao-em-curitiba" element={<VideoInspecaoCuritiba />} />
        <Route path="/encanador-urgente-curitiba" element={<EncanadorUrgenteCuritiba />} />
        <Route path="/desentupidora-hoje-curitiba" element={<DesentupidoraHojeCuritiba />} />
        <Route path="/limpeza-de-caixa-de-gordura-curitiba" element={<LimpezaCaixaGorduraCuritiba />} />
        <Route path="/vazamento-de-agua-em-curitiba" element={<VazamentoAguaCuritiba />} />
        <Route path="/desentupidora-em-condominio-curitiba" element={<DesentupidoraCondominioCuritiba />} />
        <Route path="/desentupidora-no-cic-curitiba" element={<DesentupidoraCicCuritiba />} />
        <Route path="/encanador-24-horas-curitiba" element={<Encanador24HorasCuritiba />} />
        <Route path="/desentupidora-em-sao-jose-dos-pinhais" element={<DesentupidoraSjp />} />
        <Route path="/encanador-em-sao-jose-dos-pinhais" element={<EncanadorSjp />} />
        <Route path="/desentupidora-em-pinhais" element={<DesentupidoraPinhais />} />
        <Route path="/encanador-em-pinhais" element={<EncanadorPinhais />} />
        <Route path="/desentupidora-em-colombo" element={<DesentupidoraColombo />} />
        <Route path="/encanador-em-colombo" element={<EncanadorColombo />} />
        <Route path="/desentupidora-em-araucaria" element={<DesentupidoraAraucaria />} />
        <Route path="/encanador-em-araucaria" element={<EncanadorAraucaria />} />
        <Route path="/desentupidora-em-campo-largo" element={<DesentupidoraCampoLargo />} />
        <Route path="/encanador-em-campo-largo" element={<EncanadorCampoLargo />} />
        <Route path="/desentupidora-em-quatro-barras" element={<DesentupidoraQuatroBarras />} />
        <Route path="/encanador-em-quatro-barras" element={<EncanadorQuatroBarras />} />
        <Route path="/desentupidora-em-piraquara" element={<DesentupidoraPiraquara />} />
        <Route path="/encanador-em-piraquara" element={<EncanadorPiraquara />} />
        <Route path="/desentupidora-em-fazenda-rio-grande" element={<DesentupidoraFazendaRioGrande />} />
        <Route path="/encanador-em-fazenda-rio-grande" element={<EncanadorFazendaRioGrande />} />
        <Route path="/encanador" element={<EncanadorHubPage />} />
        <Route path="/encanador/:a" element={<EncanadorPage />} />
        <Route path="/encanador/:a/:b" element={<EncanadorPage />} />
        <Route path="/local/cidade/:city/:bairro" element={<MetroNeighborhoodPage />} />
        <Route path="/local/:type/:slug" element={<LocationPage />} />
        <Route path="/servicos/:slug" element={<ServicePage />} />
        <Route path="/como-funciona" element={<HowItWorksPage />} />
        <Route path="/cobertura" element={<CoveragePage />} />
        <Route path="/duvidas" element={<FaqPage />} />
        <Route path="/mapa-do-site" element={<SitemapPage />} />
        <Route path="/suprema-sites" element={<SupremaPage />} />
        <Route path={SANITATION_PATH} element={<SanitationHistory />} />
        {/* Catch-all route for 404 errors */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
