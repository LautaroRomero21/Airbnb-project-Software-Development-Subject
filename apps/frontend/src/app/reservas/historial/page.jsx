'use client';

import { useEffect, useState, useContext } from 'react';
import { UsuarioContext } from '@/context/UsuarioContext';
import { obtenerReservasPorUsuario } from '@/services/ReservasService';
import ReservaCard from '@/components/HistorialReservas/ReservaCard';
import Navbar from '@/components/NavBar/NavBar';
import styles from '../../../styles/reservas/HistorialReservas.module.css';
import { toast } from 'react-toastify';
import ProtectedRoute from '@/components/Auth/ProtectedRoute';

export default function HistorialReservasPage() {
    const { usuario } = useContext(UsuarioContext);
    const [reservas, setReservas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [paginaActual, setPaginaActual] = useState(1);
    const reservasPorPagina = 8;

    useEffect(() => {
        if (!usuario?.id) return;

        async function cargarReservas() {
            try {
                const datos = await obtenerReservasPorUsuario(usuario.id);
                const ordenadas = datos.sort(
                    (a, b) => new Date(b.fechaAlta) - new Date(a.fechaAlta)
                );
                setReservas(ordenadas);
            } catch (err) {
                console.error('Error al obtener reservas:', err);
                toast.error('No se pudieron obtener tus reservas.', { className: 'toast-custom' });
            } finally {
                setLoading(false);
            }
        }

        cargarReservas();
    }, [usuario]);

    const totalPaginas = Math.ceil(reservas.length / reservasPorPagina);
    const indiceInicio = (paginaActual - 1) * reservasPorPagina;
    const reservasPagina = reservas.slice(indiceInicio, indiceInicio + reservasPorPagina);

    const cambiarPagina = (nuevaPagina) => {
        if (nuevaPagina >= 1 && nuevaPagina <= totalPaginas) {
            setPaginaActual(nuevaPagina);
        }
    };

    return (
        <ProtectedRoute>
            <section className={styles.historialContainer}>
                <Navbar />
                <h1 className={styles.tituloHistorial}>Mi Historial de Reservas</h1>

                {loading ? (
                    <p className={styles.estadoCargando}>Cargando reservas...</p>
                ) : reservas.length === 0 ? (
                    <p className={styles.estadoVacio}>No tenés reservas registradas.</p>
                ) : (
                    <>
                        <div className={styles.gridReservas}>
                            {reservasPagina.map((reserva) => (
                                <ReservaCard key={reserva._id} reserva={reserva} />
                            ))}
                        </div>

                        <div className={styles.paginacion}>
                            <button onClick={() => cambiarPagina(paginaActual - 1)} disabled={paginaActual === 1}>
                                Anterior
                            </button>
                            <span>Página {paginaActual} de {totalPaginas}</span>
                            <button onClick={() => cambiarPagina(paginaActual + 1)} disabled={paginaActual === totalPaginas}>
                                Siguiente
                            </button>
                        </div>
                    </>
                )}
            </section>
        </ProtectedRoute>
    );
}
