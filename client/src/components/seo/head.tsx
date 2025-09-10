import { Helmet } from 'react-helmet-async';
import { SEOData } from '@/lib/seo-data';

interface SEOHeadProps {
  seo: SEOData;
}

export function SEOHead({ seo }: SEOHeadProps) {
  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      
      {seo.canonical && <link rel="canonical" href={seo.canonical} />}
      
      {seo.openGraph && (
        <>
          <meta property="og:type" content={seo.openGraph.type} />
          <meta property="og:url" content={seo.openGraph.url} />
          <meta property="og:title" content={seo.openGraph.title} />
          <meta property="og:description" content={seo.openGraph.description} />
          <meta property="og:image" content={seo.openGraph.image} />
        </>
      )}
      
      {seo.twitter && (
        <>
          <meta property="twitter:card" content={seo.twitter.card} />
          <meta property="twitter:url" content={seo.openGraph?.url} />
          <meta property="twitter:title" content={seo.twitter.title} />
          <meta property="twitter:description" content={seo.twitter.description} />
          <meta property="twitter:image" content={seo.twitter.image} />
        </>
      )}
      
      {seo.jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(seo.jsonLd)}
        </script>
      )}
    </Helmet>
  );
}
