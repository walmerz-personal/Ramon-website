import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';

const SEO = ({ title, description, image, type = 'website' }) => {
    const { language } = useLanguage();

    const siteTitle = "Ramon Catalan | Pianist, Conductor, Composer";
    const defaultDesc = language === 'en'
        ? "Official website of Ramon Catalan, a versatile Chilean-American pianist, conductor, and composer based in New York."
        : "Sitio web oficial de Ramon Catalan, versátil pianista, director y compositor chileno-estadounidense radicado en Nueva York.";

    const fullTitle = title ? `${title} | Ramon Catalan` : siteTitle;
    const metaDesc = description || defaultDesc;
    const metaImage = image || "https://ramoncatalan.com/og-image.jpg"; // Placeholder

    return (
        <Helmet>
            {/* Standard metadata tags */}
            <title>{fullTitle}</title>
            <meta name='description' content={metaDesc} />

            {/* Open Graph tags */}
            <meta property="og:type" content={type} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={metaDesc} />
            <meta property="og:image" content={metaImage} />

            {/* Twitter tags */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={metaDesc} />
            <meta name="twitter:image" content={metaImage} />

            {/* Schema.org JSON-LD */}
            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "MusicGroup",
                    "name": "Ramon Catalan",
                    "url": "https://ramoncatalan.com",
                    "logo": "https://ramoncatalan.com/logo.png",
                    "sameAs": [
                        "https://www.facebook.com/ramoncatalan",
                        "https://www.instagram.com/ramoncatalan",
                        "https://www.youtube.com/ramoncatalan"
                    ],
                    "description": metaDesc
                })}
            </script>
        </Helmet>
    );
};

export default SEO;
