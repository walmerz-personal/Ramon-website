import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';

const SEO = ({ title, description, image, type = 'website' }) => {
    const { language } = useLanguage();

    const siteTitle = "Ramon Catalan | Pianist, Conductor, Composer — Available for Concerts & Commissions";
    const defaultDesc = language === 'en'
        ? "Ramon Catalan — pianist, conductor, composer. Available for live performances and commissioned work. Charming melancholic melodies; South American folkloric roots with romantic and modern soundscapes. For concert organizers and filmmakers."
        : "Ramon Catalan — pianista, director, compositor. Disponible para actuaciones en vivo y trabajo por encargo. Melodías melancólicas y encantadoras; raíces folclóricas sudamericanas con paisajes sonoros románticos y modernos. Para organizadores de conciertos y cineastas.";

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
                        "https://www.facebook.com/profile.php?id=100063706984794",
                        "https://www.instagram.com/ramoncatalan75/",
                        "https://www.youtube.com/@Catalan1975",
                        "https://www.linkedin.com/in/ramon-catalan-7a9192154/"
                    ],
                    "description": metaDesc
                })}
            </script>
        </Helmet>
    );
};

export default SEO;
