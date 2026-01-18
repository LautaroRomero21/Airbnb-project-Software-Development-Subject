'use client';
import { useContext, useEffect, useState } from 'react';
import { UsuarioContext } from '@/context/UsuarioContext';
import { obtenerReservasPorAnfitrion } from '@/services/ReservasService';
import ReservaCardAnfitrion from '@/components/anfitrion/ReservaCardAnfitrion';
import Navbar from '@/components/NavBar/NavBar';
import ProtectedRouteAnfitrion from '@/components/Auth/ProtectedRouteAnfitrion';
import styles from '../../styles/reservas/HistorialReservas.module.css';

export default function MisReservasPage() {
    const { usuario } = useContext(UsuarioContext);
    const [reservas, setReservas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [paginaActual, setPaginaActual] = useState(1);
    const reservasPorPagina = 8;

    useEffect(() => {
        if (!usuario?.id) return;

        async function fetchData() {
            try {
                const data = await obtenerReservasPorAnfitrion(usuario.id);
                const ordenadas = data.sort((a, b) => new Date(b.fechaAlta) - new Date(a.fechaAlta));
                setReservas(ordenadas);
            } catch (e) {
                console.error('Error al obtener reservas del anfitrión', e);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [usuario?.id]);

    const totalPaginas = Math.ceil(reservas.length / reservasPorPagina);
    const indiceInicio = (paginaActual - 1) * reservasPorPagina;
    const reservasPagina = reservas.slice(indiceInicio, indiceInicio + reservasPorPagina);

    const cambiarPagina = (nuevaPagina) => {
        if (nuevaPagina >= 1 && nuevaPagina <= totalPaginas) {
            setPaginaActual(nuevaPagina);
        }
    };

    return (
        <ProtectedRouteAnfitrion>
            <section className={styles.historialContainer}>
                <Navbar />
                <h1 className={styles.tituloHistorial}>Reservas en tus Alojamientos</h1>

                {loading ? (
                    <p className={styles.estadoCargando}>Cargando reservas...</p>
                ) : reservas.length === 0 ? (
                    <p className={styles.estadoVacio}>No tenés reservas registradas.</p>
                ) : (
                    <>
                        <div className={styles.gridReservas}>
                            {reservasPagina.map((reserva) => (
                                <ReservaCardAnfitrion key={reserva._id} reserva={reserva} />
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
        </ProtectedRouteAnfitrion>
    );
}
