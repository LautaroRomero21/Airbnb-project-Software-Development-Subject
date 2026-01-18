'use client';
import { useContext, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { UsuarioContext } from '@/context/UsuarioContext';
import { toast } from 'react-toastify';

export default function ProtectedRoute({ children }) {
    const { usuario, loading } = useContext(UsuarioContext);
    const router = useRouter();

    useEffect(() => {
        if (!loading && !usuario) {
            toast.error('Debés iniciar sesión.');
            router.replace('/');
        }
    }, [usuario, loading, router]);

    if (loading) return null;
    if (!usuario) return null;

    return children;
}
