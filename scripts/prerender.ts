import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import * as reactHelmetAsync from 'react-helmet-async';
import fs from 'fs';
import path from 'path';
import { AppRoutes } from '../App';
import { SERVICES, NEIGHBORHOODS, toSlug } from '../constants';
import { 
  CONFIRMED_METROPOLITAN_CITIES, 
  CONSOLIDATED_BAIRROS, 
  CONSOLIDATED_CITIES,
  getAllRedirectRules 
} from '../consolidations';
import { QUALIFIED_PAGES } from '../data/metroNeighborhoods';
import { SITE_ASSETS } from './site-assets';
import { SITE_ASSETS_PINHAIS } from './site-assets-pinhais';
import { SITE_ASSETS_COLOMBO } from './site-assets-colombo';
import { SITE_ASSETS_ARAUCARIA } from './site-assets-araucaria';
import { SITE_ASSETS_FAZENDA } from './site-assets-fazenda';
import { SITE_ASSETS_CAMPOLARGO } from './site-assets-campolargo';
import { SITE_ASSETS_QUATROBARRAS } from './site-assets-quatrobarras';
import { SITE_ASSETS_PIRAQUARA } from './site-assets-piraquara';
import { getEncanadorLocations, ENCANADOR_HUB_PATH, ENCANADOR_LASTMOD } from '../lib/encanadorContent';
import { desentRmcLocations } from '../lib/desentupidoraContent';

const HelmetProvider = (reactHelmetAsync as any).HelmetProvider || (reactHelmetAsync as any).default?.HelmetProvider;

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_URL = 'https://adpservicos.app.br';

interface RouteInfo {
  path: string;
  isIndexable: boolean;
  priority: string;
  changefreq: string;
  lastmod?: string;
}

function getAllRoutes(): RouteInfo[] {
  const routes: RouteInfo[] = [
    { path: '/', isIndexable: true, priority: '1.0', changefreq: 'weekly' },
    { path: '/desentupidora-perto-de-mim', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/encanador-24h-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/quanto-custa-desentupidora-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/desentupidora-urgente-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/desentupidora-24-horas-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/encanador-perto-de-mim-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/encanadores-em-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/caca-vazamentos-em-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/limpeza-de-caixa-dagua-em-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/mau-cheiro-de-esgoto-em-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/limpeza-de-fossa-em-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/hidrojateamento-em-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/vaso-sanitario-entupido-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/pia-entupida-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/ralo-entupido-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/desentupimento-de-esgoto-em-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/video-inspecao-em-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/encanador-urgente-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/desentupidora-hoje-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/limpeza-de-caixa-de-gordura-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/vazamento-de-agua-em-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/desentupidora-em-condominio-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/desentupidora-no-cic-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/encanador-24-horas-curitiba', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/desentupidora-em-sao-jose-dos-pinhais', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/encanador-em-sao-jose-dos-pinhais', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/desentupidora-em-pinhais', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/encanador-em-pinhais', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/desentupidora-em-colombo', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/encanador-em-colombo', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/desentupidora-em-araucaria', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/encanador-em-araucaria', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/desentupidora-em-fazenda-rio-grande', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/encanador-em-fazenda-rio-grande', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/desentupidora-em-campo-largo', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/encanador-em-campo-largo', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/desentupidora-em-quatro-barras', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/encanador-em-quatro-barras', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/desentupidora-em-piraquara', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/encanador-em-piraquara', isIndexable: true, priority: '0.95', changefreq: 'weekly' },
    { path: '/como-funciona', isIndexable: true, priority: '0.8', changefreq: 'monthly' },
    { path: '/cobertura', isIndexable: true, priority: '0.9', changefreq: 'weekly' },
    { path: '/duvidas', isIndexable: true, priority: '0.8', changefreq: 'monthly' },
    { path: '/mapa-do-site', isIndexable: true, priority: '0.8', changefreq: 'weekly' },
    { path: '/guias/historia-do-saneamento', isIndexable: true, priority: '0.7', changefreq: 'monthly' },
    { path: '/suprema-sites', isIndexable: false, priority: '0.1', changefreq: 'yearly' },
    // Unificada na home em 2026-12-18: página noindex com canonical e refresh para "/"
    { path: '/desentupidora-curitiba', isIndexable: false, priority: '0.1', changefreq: 'yearly' }
  ];

  // 6 Serviços Especializados
  for (const s of SERVICES) {
    routes.push({
      path: `/servicos/${s.slug}`,
      isIndexable: true,
      priority: '0.9',
      changefreq: 'weekly'
    });
  }

  // 11 Cidades Confirmadas na Região Metropolitana
  for (const city of CONFIRMED_METROPOLITAN_CITIES) {
    routes.push({
      path: `/local/cidade/${toSlug(city)}`,
      isIndexable: true,
      priority: '0.9',
      changefreq: 'monthly'
    });
  }

  // 74 Bairros Oficiais de Curitiba
  const officialBairros = NEIGHBORHOODS.filter(n => !CONSOLIDATED_BAIRROS[toSlug(n)]);
  for (const b of officialBairros) {
    routes.push({
      path: `/local/bairro/${toSlug(b)}`,
      isIndexable: true,
      priority: '0.8',
      changefreq: 'monthly'
    });
  }

  // 71 Bairros Consolidados (Não indexáveis, apenas para fallback com noindex e meta refresh)
  for (const slug of Object.keys(CONSOLIDATED_BAIRROS)) {
    routes.push({
      path: `/local/bairro/${slug}`,
      isIndexable: false,
      priority: '0.1',
      changefreq: 'yearly'
    });
  }

  // 18 Cidades Consolidadas (Não indexáveis)
  for (const slug of Object.keys(CONSOLIDATED_CITIES)) {
    routes.push({
      path: `/local/cidade/${slug}`,
      isIndexable: false,
      priority: '0.1',
      changefreq: 'yearly'
    });
  }

  // Bairros de cidades da RMC com página própria qualificada (data/metroNeighborhoods.ts)
  for (const p of QUALIFIED_PAGES) {
    routes.push({
      path: `/local/cidade/${p.citySlug}/${p.slug}`,
      isIndexable: true,
      priority: '0.6',
      changefreq: 'monthly',
      lastmod: p.lastmod
    });
  }

  // Encanador por localidade (bairros de Curitiba, cidades e bairros da RMC), 2026-12-20
  routes.push({ path: ENCANADOR_HUB_PATH, isIndexable: true, priority: '0.9', changefreq: 'weekly', lastmod: ENCANADOR_LASTMOD });
  for (const l of getEncanadorLocations()) {
    routes.push({
      path: l.path,
      isIndexable: true,
      priority: l.kind === 'rmc' ? '0.6' : '0.8',
      changefreq: 'monthly',
      lastmod: ENCANADOR_LASTMOD
    });
  }

  // Desentupidora nos bairros da RMC que ainda não tinham página (2026-12-20)
  const qualified = new Set(QUALIFIED_PAGES.map((p) => `${p.citySlug}/${p.slug}`));
  for (const l of desentRmcLocations()) {
    if (qualified.has(`${l.citySlug}/${l.slug}`)) continue;
    routes.push({ path: `/local/cidade/${l.citySlug}/${l.slug}`, isIndexable: true, priority: '0.6', changefreq: 'monthly', lastmod: ENCANADOR_LASTMOD });
  }

  return routes;
}

function generateSitemap(routes: RouteInfo[]): string {
  const indexableRoutes = routes.filter(r => r.isIndexable);
  const now = new Date().toISOString().split('T')[0];

  const xmlEntries = indexableRoutes.map(r => {
    const loc = r.path === '/' ? BASE_URL : `${BASE_URL}${r.path}`;
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${r.lastmod || now}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlEntries}
</urlset>
`;
}

function updateRedirectConfigFiles() {
  const redirectRules = getAllRedirectRules();

  // 1. Gera _redirects para Netlify / Cloudflare Pages
  const redirectsFile = path.resolve(process.cwd(), '_redirects');
  const distRedirectsFile = path.join(DIST_DIR, '_redirects');
  
  let redirectsContent = '# Redirecionamentos 301 permanentes de URLs consolidadas\n';
  for (const rule of redirectRules) {
    redirectsContent += `${rule.fromPath} ${rule.targetPath} 301!\n`;
  }
  redirectsContent += '\n# Rota 404 para URLs inexistentes\n/* /404.html 404\n';

  fs.writeFileSync(redirectsFile, redirectsContent, 'utf-8');
  fs.writeFileSync(distRedirectsFile, redirectsContent, 'utf-8');
  console.log(`✓ Atualizado: _redirects com ${redirectRules.length} regras de 301 permanente`);

  // 2. Gera vercel.json para hospedagem na Vercel
  const vercelFile = path.resolve(process.cwd(), 'vercel.json');
  const vercelConfig = {
    cleanUrls: true,
    trailingSlash: false,
    redirects: redirectRules.map(r => ({
      source: r.fromPath,
      destination: r.targetPath,
      statusCode: 301
    })),
    routes: [
      { handle: "filesystem" },
      { src: "/(.*)", status: 404, dest: "/404.html" }
    ]
  };

  fs.writeFileSync(vercelFile, JSON.stringify(vercelConfig, null, 2), 'utf-8');
  console.log(`✓ Atualizado: vercel.json com ${redirectRules.length} regras de redirect permanente`);
}

async function prerender() {
  console.log('🚀 Iniciando auditoria e pré-renderização estática (SSG)...');

  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('❌ Erro: dist/index.html não foi encontrado. Execute vite build primeiro.');
    process.exit(1);
  }

  const rawTemplate = fs.readFileSync(templatePath, 'utf-8');
  const cleanTemplate = rawTemplate
    .replace(/<meta\s+name=["']description["'][^>]*>\s*/gi, '')
    .replace(/<meta\s+property=["']og:title["'][^>]*>\s*/gi, '')
    .replace(/<meta\s+property=["']og:description["'][^>]*>\s*/gi, '')
    .replace(/<meta\s+property=["']og:type["'][^>]*>\s*/gi, '');

  const allRoutes = getAllRoutes();

  // Inclui rota 404 para gerar dist/404.html
  const renderTargets = [
    ...allRoutes.map(r => ({ route: r.path, is404: false })),
    { route: '/404-not-found-page', is404: true }
  ];

  console.log(`Renderizando ${renderTargets.length} rotas para HTML estático...`);

  for (const target of renderTargets) {
    const helmetContext: { helmet?: any } = {};

    const appHtml = renderToString(
      React.createElement(
        HelmetProvider,
        { context: helmetContext },
        React.createElement(
          StaticRouter,
          { location: target.route },
          React.createElement(AppRoutes)
        )
      )
    );

    const { helmet } = helmetContext;

    let html = cleanTemplate;

    // Atualiza title
    if (helmet && helmet.title) {
      const titleTag = helmet.title.toString();
      if (titleTag) {
        html = html.replace(/<title>.*?<\/title>/i, titleTag);
      }
    }

    // Injeta meta, links e JSON-LD no head
    if (helmet) {
      const metaTags = helmet.meta ? helmet.meta.toString() : '';
      const linkTags = helmet.link ? helmet.link.toString() : '';
      const scriptTags = helmet.script ? helmet.script.toString() : '';

      const tagsToInsert = `\n    ${metaTags}\n    ${linkTags}\n    ${scriptTags}\n  `;
      html = html.replace('</head>', `${tagsToInsert}</head>`);
    }

    // Injeta corpo da aplicação
    html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    // Gravação dos arquivos
    if (target.is404) {
      const out404 = path.join(DIST_DIR, '404.html');
      fs.writeFileSync(out404, html, 'utf-8');
    } else if (target.route === '/') {
      fs.writeFileSync(templatePath, html, 'utf-8');
    } else {
      const routeFolder = path.join(DIST_DIR, target.route);
      fs.mkdirSync(routeFolder, { recursive: true });
      fs.writeFileSync(path.join(routeFolder, 'index.html'), html, 'utf-8');

      const flatHtmlPath = `${path.join(DIST_DIR, target.route)}.html`;
      fs.mkdirSync(path.dirname(flatHtmlPath), { recursive: true });
      fs.writeFileSync(flatHtmlPath, html, 'utf-8');
    }
  }

  // Gera sitemap.xml estritamente com URLs canônicas indexáveis
  const indexableCount = allRoutes.filter(r => r.isIndexable).length;
  const sitemapXml = generateSitemap(allRoutes);
  const publicSitemap = path.resolve(process.cwd(), 'public/sitemap.xml');
  const distSitemap = path.join(DIST_DIR, 'sitemap.xml');

  fs.writeFileSync(publicSitemap, sitemapXml, 'utf-8');
  fs.writeFileSync(distSitemap, sitemapXml, 'utf-8');
  console.log(`✓ Gerado: sitemap.xml estritamente com ${indexableCount} URLs canônicas indexáveis (Status 200)`);

  // Grava assets binários (OG, favicons RealFavicon, imagens dos hubs) no dist
  for (const [rel, b64] of Object.entries({ ...SITE_ASSETS, ...SITE_ASSETS_PINHAIS, ...SITE_ASSETS_COLOMBO, ...SITE_ASSETS_ARAUCARIA, ...SITE_ASSETS_FAZENDA, ...SITE_ASSETS_CAMPOLARGO, ...SITE_ASSETS_QUATROBARRAS, ...SITE_ASSETS_PIRAQUARA })) {
    const dest = path.join(DIST_DIR, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, Buffer.from(b64, 'base64'));
  }
  console.log(`✓ Gravados ${Object.keys({ ...SITE_ASSETS, ...SITE_ASSETS_PINHAIS, ...SITE_ASSETS_COLOMBO, ...SITE_ASSETS_ARAUCARIA, ...SITE_ASSETS_FAZENDA, ...SITE_ASSETS_CAMPOLARGO, ...SITE_ASSETS_QUATROBARRAS, ...SITE_ASSETS_PIRAQUARA }).length} assets (og-adp.jpg, favicons, imagens)`);

  // Atualiza _redirects e vercel.json
  updateRedirectConfigFiles();

  console.log('✅ Auditoria e pré-renderização concluídas com sucesso!');
}

prerender().catch(err => {
  console.error('❌ Falha na pré-renderização:', err);
  process.exit(1);
});
