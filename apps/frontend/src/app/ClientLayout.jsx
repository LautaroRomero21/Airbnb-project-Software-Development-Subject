'use client';

import { ToastContainer } from 'react-toastify';
import { UsuarioProvider } from '../context/UsuarioContext';

const originalWarn = console.warn;
console.warn = (...args) => {
    if (typeof args[0] === 'string' && args[0].includes('[antd: compatible]')) {
        return;
    }
    originalWarn(...args);
};

const originalError = console.error;
console.error = (...args) => {
    if (
        typeof args[0] === 'string' &&
        args[0].includes('Failed to execute \'removeChild\'')
    ) {
        return;
    }
    originalError(...args);
};

export default function ClientLayout({ children }) {
    return (
        <UsuarioProvider>
            {children}
            <ToastContainer
                position="bottom-right"
                autoClose={2500}
                hideProgressBar
                closeOnClick
                pauseOnHover={false}
                draggable={false}
                limit={3}
            />
        </UsuarioProvider>
    );
}
