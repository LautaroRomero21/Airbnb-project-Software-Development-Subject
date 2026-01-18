'use client';

import { useState, useRef, useEffect, useContext } from 'react';
import { Menu, X, Bell } from 'lucide-react';
import { obtenerNoLeidas } from '../../services/NotificacionService.js';
import NotificationDropdown from './NotificacionDropdown.jsx';
import styles from '../../styles/components/NavBar.module.css';
import Link from 'next/link';
import { UsuarioContext } from '@/context/UsuarioContext';

export default function Navbar({ modoClaro = false }) {
    const { usuario } = useContext(UsuarioContext);

    const [menuOpen, setMenuOpen] = useState(false);
    const [mostrarDropdown, setMostrarDropdown] = useState(false);
    const [hayNoLeidas, setHayNoLeidas] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        if (!usuario?.id) return;

        async function checkNotificaciones() {
            try {
                const noLeidas = await obtenerNoLeidas(usuario.id);
                setHayNoLeidas(noLeidas.length > 0);
            } catch (e) {
                console.error('Error al verificar notificaciones no leídas', e);
            }
        }

        checkNotificaciones();
    }, [usuario?.id]);

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setMostrarDropdown(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <nav className={`${styles.nav} ${modoClaro ? styles.navClaro : ''}`}>
            <Link href="/home" className={`${styles.logo} ${modoClaro ? styles.textoClaro : ''}`}>
                Birbnb
            </Link>

            <button className={styles.menuToggle} onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <X size={28} color="var(--foreground)" /> : <Menu size={28} color="var(--foreground)" />}
            </button>

            <div className={`${styles.navLinks} ${menuOpen ? styles.showMenu : ''}`}>
                <Link href="/home" className={modoClaro ? styles.textoClaro : ''}>Home</Link>
                <Link href="/alojamientos" className={modoClaro ? styles.textoClaro : ''}>Alojamientos</Link>
                <Link href="/reservas/historial" className={modoClaro ? styles.textoClaro : ''}>Mis Reservas</Link>

                {usuario?.rol === 'anfitrion' && (
                    <Link href="/anfitrion" className={modoClaro ? styles.textoClaro : ''}>Mis alojamientos</Link>
                )}

                {usuario?.id && (
                    <div className="relative" ref={dropdownRef}>
                        <div className="relative">
                            <Bell
                                size={28}
                                className="cursor-pointer"
                                onClick={() => setMostrarDropdown(prev => !prev)}
                            />
                            {hayNoLeidas && (
                                <span className="absolute top-0 right-0 block w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white"></span>
                            )}
                        </div>
                        {mostrarDropdown && (
                            <div className="absolute mt-2 z-50 left-1/2 -translate-x-1/2 sm:right-0 sm:left-auto sm:translate-x-0">
                                <NotificationDropdown userId={usuario.id} />
                            </div>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}
