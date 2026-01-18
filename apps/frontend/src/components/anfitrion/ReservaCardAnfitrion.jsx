'use client';

import { useState } from 'react';
import { Modal } from 'antd';
import { toast } from 'react-toastify';
import styles from '../../styles/reservas/ReservaCard.module.css';
import api from '@/services/api';
import { aceptarReserva } from '@/services/ReservasService';
import { useRouter } from 'next/navigation';

export default function ReservaCardAnfitrion({ reserva }) {
    const {
        alojamiento,
        huesped,
        cantHuespedes,
        precioPorNoche,
        rangoFechas
    } = reserva;

    const [estadoLocal, setEstadoLocal] = useState(reserva.estado);
    const esCancelada = estadoLocal === 'cancelada';
    const backendUrl = api.defaults.baseURL;
    const fotosAdaptadas = alojamiento.fotos?.map(f =>
        f.path?.startsWith('http') ? f.path : `${backendUrl}${f.path}`
    ) || ['/placeholder.jpg'];

    const [index, setIndex] = useState(0);
    const imagen = fotosAdaptadas[index];
    const router = useRouter();


    const formatFecha = (fechaStr) =>
        new Date(fechaStr).toLocaleDateString('es-AR', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });

    const estadoColor = {
        pendiente: '🟡',
        confirmada: '🟢',
        cancelada: '⚫',
    };

    const [mostrarConfirmar, setMostrarConfirmar] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleConfirmar = async () => {
        try {
            setLoading(true);
            await aceptarReserva(reserva._id);
            toast.success('Reserva confirmada con éxito!', {
                className: 'toast-custom',
                autoClose: 2000,
                hideProgressBar: false,
            });
            setEstadoLocal('confirmada');
        } catch (error) {
            toast.error('❌ Error al confirmar la reserva', {
                className: 'toast-custom',
            });
        } finally {
            setLoading(false);
            setMostrarConfirmar(false);
        }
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
                    <span className={styles.estado}>{estadoColor[estadoLocal]} {estadoLocal.toUpperCase()}</span>

                    <p><strong style={{ color: 'var(--accent)' }}>Huésped:</strong> {huesped.nombre} ({huesped.email})</p>
                    <p><strong style={{ color: 'var(--accent)' }}>Desde:</strong> {formatFecha(rangoFechas.fechaInicio)}</p>
                    <p><strong style={{ color: 'var(--accent)' }}>Hasta:</strong> {formatFecha(rangoFechas.fechaFin)}</p>

                    <p className={styles.precio}>
                        ${precioPorNoche} <span>/ noche</span>
                    </p>

                    {estadoLocal === 'pendiente' && (
                        <div className={styles.acciones}>
                            <button onClick={() => setMostrarConfirmar(true)}>Confirmar</button>
                        </div>
                    )}
                </div>
            </div>

            <Modal
                centered
                title="¿Está seguro de confirmar esta reserva?"
                open={mostrarConfirmar}
                onOk={handleConfirmar}
                onCancel={() => setMostrarConfirmar(false)}
                okText="Sí"
                cancelText="No"
                confirmLoading={loading}
                className="custom-confirm-modal"
            />
        </>
    );
}