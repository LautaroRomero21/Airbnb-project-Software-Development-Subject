'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from '../../styles/reservas/ReservaCard.module.css';
import { cancelarReserva } from '@/services/ReservasService';
import { toast } from 'react-toastify';

export default function CancelarReservaModal({ reservaId, onClose, onSuccess }) {
    const [motivo, setMotivo] = useState('');
    const [loading, setLoading] = useState(false);

    const handleCancelar = async () => {
        try {
            onClose();
            setLoading(true);
            const data = await cancelarReserva(reservaId, motivo);
            toast.success('Reserva cancelada correctamente.', {
                className: 'toast-custom',
                autoClose: 2000,
                hideProgressBar: false,
            });
            setTimeout(() => {
                onSuccess(data);
            }, 2000);
        } catch (e) {
            toast.error('❌ Error al cancelar la reserva.', {
                className: 'toast-custom',
            });
        } finally {
            setLoading(false);
        }
    };


    return (
        <AnimatePresence>
            <motion.div
                className={styles.modalOverlay}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            >
                <motion.div
                    className={styles.modal}
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                    <h3 className="text-2xl mb-4">Cancelar Reserva</h3>
                    <label className="block mb-1">Motivo (opcional)</label>
                    <textarea
                        className={styles.textarea}
                        placeholder="Escribí un motivo si querés..."
                        value={motivo}
                        onChange={(e) => setMotivo(e.target.value)}
                    />
                    <div className={styles.modalButtons}>
                        <button onClick={handleCancelar} disabled={loading}>Confirmar</button>
                        <button onClick={onClose}>Cerrar</button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
