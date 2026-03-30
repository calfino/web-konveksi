import React from 'react';
import { useProductContext } from '../context/ProductContext';
import { useLocale } from '../context/LocaleContext';
import ProductCard from './ProductCard';

const ProductShowcase = () => {
    const { products } = useProductContext();
    const { t } = useLocale();

    return (
        <section id="products" style={{ padding: '4rem 0' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                        {t.showcase.title1} <span className="text-gradient">{t.showcase.titleGradient}</span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        {t.showcase.subtitle}
                    </p>
                </div>

                {products.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>
                        {t.showcase.empty}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '2rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem', gridColumn: '1 / -1' }}>
                            {products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ProductShowcase;
