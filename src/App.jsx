import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/AdminDashboard';
import ProductForm from './pages/ProductForm';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/add" element={<ProductForm />} />
      <Route path="/admin/edit/:id" element={<ProductForm />} />
    </Routes>
  );
}

export default App;
