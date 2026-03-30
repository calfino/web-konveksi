import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLocale } from '../context/LocaleContext';

const Hero = () => {
    const { t } = useLocale();

    return (
        <section style={{
            padding: '6rem 0',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background decoration */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                left: '20%',
                width: '60vw',
                height: '60vw',
                background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
                borderRadius: '50%',
                zIndex: -1,
                pointerEvents: 'none'
            }} />

            <div className="container grid md:grid-cols-2 gap-8 items-center">
                <div className="animate-slide-up flex flex-col gap-4">
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
                        {t.hero.title1} <br />
                        <span className="text-gradient">{t.hero.titleGradient}</span>
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', marginBottom: '2rem', maxWidth: '480px' }}>
                        {t.hero.subtitle}
                    </p>

                    <div className="flex gap-4" style={{ marginBottom: '2rem' }}>
                        <Link to="#products" className="btn btn-primary">
                            {t.hero.btnViewCollection}
                        </Link>
                        <Link to="/admin" className="btn btn-secondary">
                            {t.hero.btnManage} <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="flex flex-col gap-2" style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                        <div className="flex items-center gap-2"><CheckCircle2 size={16} color="var(--success)" /> {t.hero.feat1}</div>
                        <div className="flex items-center gap-2"><CheckCircle2 size={16} color="var(--success)" /> {t.hero.feat2}</div>
                        <div className="flex items-center gap-2"><CheckCircle2 size={16} color="var(--success)" /> {t.hero.feat3}</div>
                    </div>
                </div>

                <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <div className="glass-panel" style={{ padding: '1rem', position: 'relative' }}>
                        <img
                            src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                            alt="T-Shirt Manufacturing"
                            style={{
                                width: '100%',
                                borderRadius: 'var(--radius-md)',
                                display: 'block'
                            }}
                        />
                        <div className="glass-panel" style={{
                            position: 'absolute',
                            bottom: '-1.5rem',
                            left: '-1.5rem',
                            padding: '1.5rem',
                            boxShadow: 'var(--shadow-lg)'
                        }}>
                            <h4 style={{ margin: 0, fontWeight: 700 }}>{t.hero.statNum}</h4>
                            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{t.hero.statText}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
