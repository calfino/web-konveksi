import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useProductContext } from '../context/ProductContext';
import { useLocale } from '../context/LocaleContext';
import { ArrowLeft, Save } from 'lucide-react';

const ProductForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, addProduct, updateProduct } = useProductContext();
    const { t } = useLocale();

    const isEditing = Boolean(id);

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        imageUrl: '',
        category: ''
    });

    useEffect(() => {
        if (isEditing) {
            const productToEdit = products.find(p => p.id === id);
            if (productToEdit) {
                setFormData({
                    name: productToEdit.name,
                    description: productToEdit.description,
                    price: productToEdit.price.toString(),
                    imageUrl: productToEdit.imageUrl,
                    category: productToEdit.category
                });
            }
        }
    }, [id, products, isEditing]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.price || !formData.category || !formData.imageUrl) {
            alert("Please fill in all required fields.");
            return;
        }

        const priceNum = parseInt(formData.price.replace(/\D/g, ''), 10);

        const productData = {
            ...formData,
            price: isNaN(priceNum) ? 0 : priceNum
        };

        if (isEditing) {
            updateProduct(id, productData);
        } else {
            addProduct(productData);
        }

        navigate('/admin');
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
            {/* Admin Nav */}
            <nav className="glass-panel" style={{ padding: '1rem 0', borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
                <div className="container flex items-center justify-between">
                    <h2 style={{ fontSize: '1.25rem', margin: 0 }} className="text-gradient">{t.admin.panel}</h2>
                    <Link to="/admin" className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                        <ArrowLeft size={16} /> {t.admin.backToDash}
                    </Link>
                </div>
            </nav>

            <main className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '800px' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2rem', margin: 0 }}>{isEditing ? t.admin.editTitle : t.admin.addTitle}</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>{isEditing ? t.admin.editSub : t.admin.addSub}</p>
                </div>

                <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '2rem' }}>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="form-group">
                            <label className="form-label" htmlFor="name">{t.admin.formName}</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="form-input"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g. Premium Custom T-Shirt"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="category">{t.admin.formCategory}</label>
                            <select
                                id="category"
                                name="category"
                                className="form-input"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="" disabled>Select category</option>
                                <option value="T-Shirt">T-Shirt</option>
                                <option value="Polo">Polo</option>
                                <option value="Shirt">Shirt</option>
                                <option value="Jacket">Jacket</option>
                                <option value="Hoodie">Hoodie</option>
                                <option value="Accessories">Accessories</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="description">{t.admin.formDesc}</label>
                        <textarea
                            id="description"
                            name="description"
                            className="form-textarea"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            placeholder="Describe the product material, fit, and use cases..."
                            required
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="form-group">
                            <label className="form-label" htmlFor="price">{t.admin.formPrice}</label>
                            <input
                                type="number"
                                id="price"
                                name="price"
                                className="form-input"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="e.g. 65000"
                                min="0"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="imageUrl">{t.admin.formImage}</label>
                            <input
                                type="url"
                                id="imageUrl"
                                name="imageUrl"
                                className="form-input"
                                value={formData.imageUrl}
                                onChange={handleChange}
                                placeholder="https://..."
                                required
                            />
                        </div>
                    </div>

                    {formData.imageUrl && (
                        <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                            <div style={{ height: '200px', width: '200px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-glass)' }}>
                                <img
                                    src={formData.imageUrl}
                                    alt="Preview"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/200x200?text=Invalid+Image'; }}
                                />
                            </div>
                        </div>
                    )}

                    <div className="flex justify-between items-center" style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-glass)' }}>
                        <Link to="/admin" className="btn btn-secondary">
                            {t.admin.btnCancel}
                        </Link>
                        <button type="submit" className="btn btn-primary">
                            <Save size={18} /> {isEditing ? t.admin.btnSaveEdit : t.admin.btnSaveAdd}
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default ProductForm;
