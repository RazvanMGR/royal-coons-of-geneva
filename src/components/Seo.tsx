import { Helmet } from 'react-helmet-async';

interface SeoProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  jsonLd?: object;
}

export const Seo = ({ 
  title = "Royal Coons of Geneva | Élevage de Maine Coons",
  description = "Élevage professionnel de Maine Coons en Suisse. Chatons d'exception - santé, tempérament, beauté. Tests génétiques, socialisation optimale.",
  image = "https://royal-coons-geneva.vercel.app/favicon.png",
  url = "https://royal-coons-geneva.vercel.app",
  jsonLd
}: SeoProps) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Royal Coons of Geneva" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* JSON-LD */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
};