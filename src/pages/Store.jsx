import React, { useEffect } from 'react';
import { ShoppingCart, Music, Disc } from 'lucide-react';
import MediaFeature from '../components/MediaFeature';
import { useLanguage } from '../context/LanguageContext';
import './Store.css';

const Store = () => {
    const { language } = useLanguage();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const products = [
        {
            id: 1,
            title: "Piano Masterpieces Vol. 1",
            type: "cd",
            price: 15.00,
            image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop",
            desc: language === 'en' ? 'A collection of Chopin and Liszt favorites.' : 'Una colección de favoritos de Chopin y Liszt.'
        },
        {
            id: 2,
            title: "Original Compositions",
            type: "sheet",
            price: 7.50,
            image: "https://images.unsplash.com/photo-1507838153414-b4b713384ebd?q=80&w=2070&auto=format&fit=crop",
            desc: language === 'en' ? 'Digital sheet music for "Eclipse" and "Solitude".' : 'Partituras digitales para "Eclipse" y "Solitude".'
        },
        {
            id: 3,
            title: "Sacred Hymns Collection",
            type: "cd",
            price: 18.00,
            image: "https://images.unsplash.com/photo-1459749411177-0473ef4877f0?q=80&w=2070&auto=format&fit=crop",
            desc: language === 'en' ? 'Organ and piano arrangements of classic hymns.' : 'Arreglos de himnos clásicos para órgano y piano.'
        }
    ];

    return (
        <div className="store-page">
            <div className="store-header">
                <div className="container">
                    <h1>{language === 'en' ? 'Store' : 'Tienda'}</h1>
                    <p>{language === 'en' ? 'Music, Sheet Music & Merchandise' : 'Música, Partituras y Mercancía'}</p>
                </div>
            </div>

            <div className="container store-content">
                <figure className="store-portrait">
                    <img
                        src="/images/ramon/ramon-hands.jpg"
                        alt={language === 'en'
                            ? "Ramon Catalan's hands at the piano"
                            : 'Las manos de Ramon Catalan al piano'}
                        loading="lazy"
                    />
                    <figcaption>
                        {language === 'en'
                            ? 'From the recording sessions — Ramon Catalan'
                            : 'De las sesiones de grabación — Ramon Catalan'}
                    </figcaption>
                </figure>

                <div className="products-grid">
                    {products.map(product => (
                        <div key={product.id} className="product-card">
                            <div className="product-image">
                                <img src={product.image} alt={product.title} loading="lazy" />
                                <div className="product-type-badge">
                                    {product.type === 'cd' ? <Disc size={16} /> : <Music size={16} />}
                                    <span>{product.type === 'cd' ? 'CD' : 'PDF'}</span>
                                </div>
                            </div>
                            <div className="product-details">
                                <h3>{product.title}</h3>
                                <p className="product-desc">{product.desc}</p>
                                <div className="product-footer">
                                    <span className="price">${product.price.toFixed(2)}</span>
                                    <button className="btn btn-small btn-cart">
                                        <ShoppingCart size={16} /> {language === 'en' ? 'Add to Cart' : 'Añadir'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="store-listen">
                    <h2 className="store-listen-title">
                        {language === 'en' ? 'Preview the music' : 'Escucha una muestra'}
                    </h2>
                    <MediaFeature
                        videoId="oSRT9QhhB5Y"
                        photo="/images/ramon/ramon-9833059.jpg"
                        photoAlt={language === 'en'
                            ? "Ramon Catalan performing live"
                            : "Ramon Catalan interpretando en vivo"}
                        caption={language === 'en'
                            ? "Live performance still"
                            : "Live performance still"}
                        watchLabel={language === 'en' ? 'Listen on YouTube' : 'Escuchar en YouTube'}
                    />
                </div>
            </div>
        </div>
    );
};

export default Store;
