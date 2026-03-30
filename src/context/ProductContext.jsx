import React, { createContext, useContext, useState, useEffect } from 'react';

const ProductContext = createContext();

export const useProductContext = () => {
  return useContext(ProductContext);
};

const initialMockProducts = [
  {
    id: '1',
    name: 'Premium Custom T-Shirt',
    description: 'High quality cotton combed 30s. Perfect for corporate events or communities.',
    price: 65000,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'T-Shirt'
  },
  {
    id: '2',
    name: 'Varsity Bomber Jacket',
    description: 'Stylish varsity jacket with custom embroidery options. Comfortable for daily wear.',
    price: 250000,
    imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Jacket'
  },
  {
    id: '3',
    name: 'Corporate Polo Shirt',
    description: 'Professional lacoste pique polo shirt with precision digital logo embroidery.',
    price: 95000,
    imageUrl: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Polo'
  },
  {
    id: '4',
    name: 'Fleece Hoodie',
    description: 'Warm and cozy fleece hoodie with vibrant plastisol printing.',
    price: 180000,
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Hoodie'
  }
];

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Load from local storage or use mock
    const stored = localStorage.getItem('konveksi_products');
    if (stored) {
      try {
        setProducts(JSON.parse(stored));
      } catch (e) {
        setProducts(initialMockProducts);
      }
    } else {
      setProducts(initialMockProducts);
      localStorage.setItem('konveksi_products', JSON.stringify(initialMockProducts));
    }
  }, []);

  // Save to local storage whenever products change
  const saveProducts = (newProducts) => {
    setProducts(newProducts);
    localStorage.setItem('konveksi_products', JSON.stringify(newProducts));
  };

  const addProduct = (product) => {
    const newProduct = { ...product, id: Date.now().toString() };
    saveProducts([...products, newProduct]);
  };

  const updateProduct = (id, updatedProduct) => {
    const updated = products.map(p => p.id === id ? { ...p, ...updatedProduct, id } : p);
    saveProducts(updated);
  };

  const deleteProduct = (id) => {
    saveProducts(products.filter(p => p.id !== id));
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};
