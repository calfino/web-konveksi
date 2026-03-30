import React from 'react';
import { useProductContext } from '../context/ProductContext';
import { useLocale } from '../context/LocaleContext';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, ArrowLeft } from 'lucide-react';

const AdminDashboard = () => {
    const { products, deleteProduct } = useProductContext();
    const { t } = useLocale();

    const handleDelete = (id) => {
        if (window.confirm(t.admin.confirmDelete)) {
            deleteProduct(id);
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
            {/* Admin Nav */}
            <nav className="glass-panel" style={{ padding: '1rem 0', borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
                <div className="container flex items-center justify-between">
                    <h2 style={{ fontSize: '1.25rem', margin: 0 }} className="text-gradient">{t.admin.panel}</h2>
                    <Link to="/" className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                        <ArrowLeft size={16} /> {t.admin.backToSite}
                    </Link>
                </div>
            </nav>

            <main className="container animate-fade-in" style={{ padding: '2rem 1.5rem' }}>
                <div className="flex items-center justify-between" style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2rem', margin: 0 }}>{t.admin.catalog}</h1>
                    <Link to="/admin/add" className="btn btn-primary">
                        <Plus size={18} /> {t.admin.addBtn}
                    </Link>
                </div>

                <div className="glass-panel" style={{ overflow: 'hidden' }}>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ background: 'rgba(255, 255, 255, 0.05)', borderBottom: '1px solid var(--border-glass)' }}>
                                    <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{t.admin.colImage}</th>
                                    <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{t.admin.colName}</th>
                                    <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{t.admin.colCategory}</th>
                                    <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{t.admin.colPrice}</th>
                                    <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{t.admin.colActions}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                            {t.admin.empty}
                                        </td>
                                    </tr>
                                ) : (
                                    products.map((product) => (
                                        <tr key={product.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                            <td style={{ padding: '1rem' }}>
                                                <img
                                                    src={product.imageUrl}
                                                    alt={product.name}
                                                    style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
                                                />
                                            </td>
                                            <td style={{ padding: '1rem', fontWeight: 500 }}>{product.name}</td>
                                            <td style={{ padding: '1rem' }}>
                                                <span style={{
                                                    fontSize: '0.75rem',
                                                    padding: '0.25rem 0.5rem',
                                                    borderRadius: 'var(--radius-full)',
                                                    background: 'rgba(99, 102, 241, 0.1)',
                                                    color: 'var(--accent-primary)'
                                                }}>
                                                    {product.category}
                                                </span>
                                            </td>
                                            <td style={{ padding: '1rem' }}>Rp {product.price.toLocaleString('id-ID')}</td>
                                            <td style={{ padding: '1rem' }}>
                                                <div className="flex gap-2">
                                                    <Link to={`/admin/edit/${product.id}`} className="btn btn-secondary" style={{ padding: '0.5rem' }} title="Edit">
                                                        <Edit2 size={16} />
                                                    </Link>
                                                    <button onClick={() => handleDelete(product.id)} className="btn btn-danger" style={{ padding: '0.5rem' }} title="Delete">
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
