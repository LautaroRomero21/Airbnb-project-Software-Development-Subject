'use client';

import { useState } from 'react';
import styles from '../../styles/reservas/ReservaCard.module.css';
import CancelarReservaModal from './CancelarReservaModal';
import ModificarReservaModal from './ModificarReservaModal';
import api from '@/services/api';
import { useRouter } from 'next/navigation';
import { obtenerSimboloMoneda } from '@/utils/obtenerSimboloMoneda';

import { parseISO, isAfter, startOfDay, format } from 'date-fns';
import { es } from 'date-fns/locale';

export default function ReservaCard({ reserva }) {
    const {
        alojamiento,
        cantHuespedes,
        precioPorNoche,
        rangoFechas,
        estado,
    } = reserva;

    const esCancelada = estado === 'cancelada';
    const backendUrl = api.defaults.baseURL;
    const fotosAdaptadas = alojamiento.fotos?.map(f =>
        f.path?.startsWith('http') ? f.path : `${backendUrl}${f.path}`
    ) || ['/placeholder.jpg'];

    const [index, setIndex] = useState(0);
    const imagen = fotosAdaptadas[index];
    const router = useRouter();

    const formatFecha = (fechaStr) =>
        format(parseISO(fechaStr), "d 'de' MMM yyyy", { locale: es });

    const estadoColor = {
        pendiente: '🟡',
        confirmada: '🟢',
        cancelada: '⚫',
    };

    const fechaInicio = parseISO(rangoFechas.fechaInicio);
    const hoy = startOfDay(new Date());

    const puedeModificar =
        ['pendiente', 'confirmada'].includes(estado) &&
        isAfter(fechaInicio, hoy);

    const [mostrarCancelar, setMostrarCancelar] = useState(false);
    const [mostrarModificar, setMostrarModificar] = useState(false);

    const handleSuccess = () => {
        window.location.reload();
    };

    return (
        <>
            <div className={`${styles.cardReserva} ${esCancelada ? styles.cancelada : ''}`}>
                <img
                    src={imagen}
                    alt={`Imagen de ${alojamiento.nombre}`}
                    className={styles.imagen}
                    style={{ cursor: 'pointer' }}
                    onClick={() => router.push(`/alojamientos/${alojamiento._id}`)}
                />

                <div className={styles.info}>
                    <h2 className={styles.nombre}>{alojamiento.nombre}</h2>
                    <span className={styles.estado}>{estadoColor[estado]} {estado.toUpperCase()}</span>

                    <p><strong style={{ color: 'var(--accent)' }}>Anfitrión:</strong> {alojamiento.anfitrion.nombre} ({alojamiento.anfitrion.email})</p>
                    <p><strong style={{ color: 'var(--accent)' }}>Desde:</strong> {formatFecha(rangoFechas.fechaInicio)}</p>
                    <p><strong style={{ color: 'var(--accent)' }}>Hasta:</strong> {formatFecha(rangoFechas.fechaFin)}</p>

                    <p className={styles.precio}>
                        {obtenerSimboloMoneda(alojamiento.moneda)} {precioPorNoche} <span>/ noche</span>
                    </p>

                    <p><strong style={{ color: 'var(--accent)' }}>Huéspedes:</strong> {cantHuespedes}</p>
                    <p>
                        <strong style={{ color: 'var(--accent)' }}>Check-In:</strong> {alojamiento.horarioCheckIn} &nbsp;
                        <strong style={{ color: 'var(--accent)' }}>Check-Out:</strong> {alojamiento.horarioCheckOut}
                    </p>

                    {puedeModificar && (
                        <div className={styles.acciones}>
                            <button onClick={() => setMostrarModificar(true)}>Modificar</button>
                            <button
                                onClick={() => setMostrarCancelar(true)}
                                style={{ backgroundColor: '#dc2626' }}
                            >
                                Cancelar
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {mostrarCancelar && (
                <CancelarReservaModal
                    reservaId={reserva._id}
                    onClose={() => setMostrarCancelar(false)}
                    onSuccess={handleSuccess}
                />
            )}

            {mostrarModificar && (
                <ModificarReservaModal
                    reserva={reserva}
                    onClose={() => setMostrarModificar(false)}
                    onSuccess={handleSuccess}
                />
            )}
        </>
    );
}
