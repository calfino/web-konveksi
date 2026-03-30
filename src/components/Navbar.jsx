import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Globe } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';

const Navbar = () => {
    const { toggleLocale, locale, t } = useLocale();

    return (
        <nav className="glass-panel" style={{
            position: 'sticky',
            top: 0,
            zIndex: 50,
            borderTop: 'none',
            borderLeft: 'none',
            borderRight: 'none',
            borderRadius: 0,
            padding: '1rem 0'
        }}>
            <div className="container flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2" style={{ fontWeight: 700, fontSize: '1.25rem' }}>
                    <Scissors className="text-gradient" size={28} />
                    <span className="text-gradient">NexStyle</span>
                </Link>
                <div className="flex gap-4 items-center">
                    <Link to="/" className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>{t.nav.home}</Link>
                    <Link to="/admin" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>{t.nav.adminPanel}</Link>

                    <button
                        onClick={toggleLocale}
                        className="flex items-center btn-secondary"
                        style={{
                            borderRadius: 'var(--radius-full)',
                            padding: '0.35rem 0.75rem',
                            border: '1px solid var(--border-glass)',
                            marginLeft: '0.5rem',
                            gap: '0.5rem',
                            fontSize: '0.875rem'
                        }}
                        title={`Toggle Language`}
                    >
                        <Globe size={16} style={{ opacity: 0.7 }} />
                        <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
                            <span style={{ fontWeight: locale === 'en' ? 700 : 400, opacity: locale === 'en' ? 1 : 0.5, transition: 'var(--transition-fast)' }}>EN</span>
                            <span style={{ opacity: 0.3 }}>|</span>
                            <span style={{ fontWeight: locale === 'id' ? 700 : 400, opacity: locale === 'id' ? 1 : 0.5, transition: 'var(--transition-fast)' }}>ID</span>
                        </div>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
