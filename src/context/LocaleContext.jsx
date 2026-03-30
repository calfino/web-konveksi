import React, { createContext, useContext, useState, useEffect } from 'react';
import { en } from '../locales/en';
import { id } from '../locales/id';

const LocaleContext = createContext();

export const useLocale = () => {
    return useContext(LocaleContext);
};

export const LocaleProvider = ({ children }) => {
    const [locale, setLocale] = useState('en');

    useEffect(() => {
        const saved = localStorage.getItem('konveksi_locale');
        if (saved) {
            setLocale(saved);
        }
    }, []);

    const toggleLocale = () => {
        const nextLocale = locale === 'en' ? 'id' : 'en';
        setLocale(nextLocale);
        localStorage.setItem('konveksi_locale', nextLocale);
    };

    const t = locale === 'en' ? en : id;

    return (
        <LocaleContext.Provider value={{ locale, toggleLocale, t }}>
            {children}
        </LocaleContext.Provider>
    );
};
