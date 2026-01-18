'use client';
import { useContext, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { UsuarioContext } from '@/context/UsuarioContext';
import { toast } from 'react-toastify';

export default function ProtectedRouteAnfitrion({ children }) {
    const { usuario, loading } = useContext(UsuarioContext);
    const router = useRouter();

    useEffect(() => {
        if (loading) return;

        if (!usuario || usuario.rol !== 'anfitrion') {
            toast.error('Solo los anfitriones tienen acceso a esta página.');
            router.replace('/');
        }
    }, [usuario, loading, router]);

    if (loading) return null;
    if (!usuario || usuario.rol !== 'anfitrion') return null;

    return children;
}
