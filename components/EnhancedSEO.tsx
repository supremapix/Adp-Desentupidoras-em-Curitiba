import React from 'react';
import * as reactHelmetAsync from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { 
  COMPANY_NAME, 
  COMPANY_LEGAL_NAME, 
  COMPANY_ADDRESS, 
  COMPANY_CITY, 
  COMPANY_STATE, 
  COMPANY_POSTAL_CODE, 
  COMPANY_COUNTRY,
  COMPANY_GEO,
  SERVICES
} from '../constants';

const Helmet = (reactHelmetAsync as any).Helmet || (reactHelmetAsync as any).default?.Helmet || (reactHelmetAsync as any);

interface EnhancedSEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: string;
  schemaData?: object | object[];
  noindex?: boolean;
  includeLocalBusiness?: boolean;
}

const EnhancedSEO: React.FC<EnhancedSEOProps> = ({ 
  title, 
  description, 
  canonicalPath = "", 
  keywords = "",
  schemaData,
  noindex = false,
  includeLocalBusiness = false
}) => {
  const location = useLocation();
  const baseUrl = "https://adpservicos.app.br";
  const currentUrl = `${baseUrl}${canonicalPath || location.pathname}`;
  const siteName = COMPANY_NAME;
  // Nome igual ao do Perfil da Empresa no Google, para o Google ligar site e ficha à mesma empresa
  const businessName = "ADP Serviços Hidráulicos";
  const logoUrl = 'https://img.supremasite.com.br/adp/logomarca-adp-encanadores-cic-em-curitiba.webp';

  const defaultSchema = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      "url": baseUrl,
      "name": siteName,
      "description": description,
      "inLanguage": "pt-BR"
    },
    {
      "@context": "https://schema.org",
      "@type": "Plumber",
      "@id": `${baseUrl}/#organization`,
      "name": businessName,
      "alternateName": [siteName, "ADP Serviços", COMPANY_LEGAL_NAME],
      "description": "Desentupidora e encanadores em Curitiba, com base no CIC: desentupimento de pias, ralos, vasos, esgoto e caixa de gordura, limpeza de fossa, caça-vazamento, hidrojateamento, limpeza de caixa d'água e vídeo inspeção.",
      "url": baseUrl,
      "telephone": "+554133451194",
      "email": "contato@adpservicos.app.br",
      "priceRange": "$$",
      "image": logoUrl,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": COMPANY_ADDRESS,
        "addressLocality": COMPANY_CITY,
        "addressRegion": COMPANY_STATE,
        "postalCode": COMPANY_POSTAL_CODE,
        "addressCountry": COMPANY_COUNTRY
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": COMPANY_GEO.latitude,
        "longitude": COMPANY_GEO.longitude
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      },
      "areaServed": [
        { "@type": "City", "name": "Curitiba" },
        { "@type": "AdministrativeArea", "name": "Região Metropolitana de Curitiba" }
      ],
      "knowsAbout": ["Desentupimento", "Desentupidora", "Encanamento", "Caça-vazamento", "Hidrojateamento", "Limpeza de fossa"],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Serviços de desentupimento e encanamento em Curitiba",
        "itemListElement": SERVICES.map(s => ({
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": s.title,
            "description": s.shortDesc,
            "url": `${baseUrl}/servicos/${s.slug}`,
            "areaServed": { "@type": "City", "name": "Curitiba" }
          }
        }))
      }
    }
  ];

  const combinedSchema = schemaData 
    ? (Array.isArray(schemaData) ? [...defaultSchema, ...schemaData] : [...defaultSchema, schemaData])
    : defaultSchema;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={currentUrl} />
      
      {noindex ? (
        <meta name="robots" content="noindex, follow" />
      ) : (
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      )}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:image" content="https://adpservicos.app.br/og-adp.jpg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/jpeg" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="https://adpservicos.app.br/og-adp.jpg" />

      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(combinedSchema)}
      </script>
    </Helmet>
  );
};

export default EnhancedSEO;
