import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductShowcase from '../components/ProductShowcase';
import Footer from '../components/Footer';

const LandingPage = () => {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <ProductShowcase />
            </main>
            <Footer />
        </>
    );
};

export default LandingPage;
