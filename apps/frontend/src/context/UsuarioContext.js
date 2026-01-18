'use client';
import { createContext, useState, useEffect } from 'react';

export const UsuarioContext = createContext();

export const UsuarioProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(null);
    const [loading, setLoading] = useState(true); // <- nuevo

    useEffect(() => {
        const userData = localStorage.getItem('usuario');
        if (userData) {
            const parsed = JSON.parse(userData);
            const ahora = Date.now();
            if (parsed.expiraEn && ahora < parsed.expiraEn) {
                setUsuario(parsed.datos);
            } else {
                localStorage.removeItem('usuario');
            }
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        if (usuario) {
            const duracionSesion = 20 * 60 * 1000;
            const expiraEn = Date.now() + duracionSesion;
            localStorage.setItem('usuario', JSON.stringify({ datos: usuario, expiraEn }));
        } else {
            localStorage.removeItem('usuario');
        }
    }, [usuario]);

    return (
        <UsuarioContext.Provider value={{ usuario, setUsuario, loading }}>
            {children}
        </UsuarioContext.Provider>
    );
};
