import React from 'react';
import { Scissors, Mail, Phone, MapPin } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';

const Footer = () => {
    const { t } = useLocale();

    return (
        <footer style={{
            background: 'var(--bg-secondary)',
            padding: '4rem 0 2rem 0',
            borderTop: '1px solid var(--border-glass)',
            marginTop: '4rem'
        }}>
            <div className="container grid md:grid-cols-3 gap-8" style={{ marginBottom: '3rem' }}>
                <div>
                    <div className="flex items-center gap-2" style={{ fontWeight: 700, fontSize: '1.25rem', marginBottom: '1rem' }}>
                        <Scissors className="text-gradient" size={24} />
                        <span>NexStyle</span>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                        {t.footer.desc}
                    </p>
                </div>

                <div>
                    <h4 style={{ marginBottom: '1rem', fontSize: '1.125rem' }}>{t.footer.quickLinks}</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <li><a href="#" style={{ transition: 'color var(--transition-fast)' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>{t.footer.aboutUs}</a></li>
                        <li><a href="#products" style={{ transition: 'color var(--transition-fast)' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>{t.footer.products}</a></li>
                        <li><a href="#" style={{ transition: 'color var(--transition-fast)' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>{t.footer.customOrders}</a></li>
                        <li><a href="#" style={{ transition: 'color var(--transition-fast)' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>{t.footer.faq}</a></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ marginBottom: '1rem', fontSize: '1.125rem' }}>{t.footer.contactUs}</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <li className="flex items-center gap-2"><MapPin size={18} /> 123 Fashion Dist, Jakarta, ID</li>
                        <li className="flex items-center gap-2"><Phone size={18} /> +62 812 3456 7890</li>
                        <li className="flex items-center gap-2"><Mail size={18} /> hello@nexstyle.id</li>
                    </ul>
                </div>
            </div>

            <div className="container" style={{
                borderTop: '1px solid var(--border-glass)',
                paddingTop: '2rem',
                textAlign: 'center',
                color: 'var(--text-secondary)',
                fontSize: '0.875rem'
            }}>
                © {new Date().getFullYear()} NexStyle. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
