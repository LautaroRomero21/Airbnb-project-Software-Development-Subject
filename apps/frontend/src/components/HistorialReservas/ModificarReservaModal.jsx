'use client';
import { useState } from 'react';
import styles from '../../styles/reservas/ReservaCard.module.css';
import { motion, AnimatePresence } from 'framer-motion';
import { modificarReserva } from '@/services/ReservasService';
import { toast } from 'react-toastify';

export default function ModificarReservaModal({ reserva, onClose, onSuccess }) {
    const [form, setForm] = useState({
        fechaInicio: reserva.rangoFechas.fechaInicio.slice(0, 10),
        fechaFin: reserva.rangoFechas.fechaFin.slice(0, 10),
        cantHuespedes: reserva.cantHuespedes,
    });

    const [loading, setLoading] = useState(false);

    const handleModificar = async () => {
        try {
            onClose();
            setLoading(true);
            const data = await modificarReserva(reserva._id, form);
            toast.success('Reserva modificada correctamente.', {
                className: 'toast-custom',
                autoClose: 2000,
                hideProgressBar: false,
            });

            setTimeout(() => {
                onSuccess(data);
            }, 2000);
        } catch (e) {
            const msg =
                typeof e?.response?.data === 'string' && e.response.data.includes('<!DOCTYPE html>')
                    ? 'Fechas inválidas.'
                    : e?.response?.data?.mensaje || 'Error inesperado al modificar la reserva.';
            toast.error(`❌ ${msg}`, { className: 'toast-custom' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                className={`${styles.modalOverlay}`}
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
                    <h3 className="text-2xl font-semibold mb-4">Modificar Reserva</h3>

                    <div className="flex flex-col gap-3">
                        <div className="flex flex-col">
                            <label className="mb-1">Fecha de inicio</label>
                            <input
                                type="date"
                                className="p-2 border border-gray-300"
                                value={form.fechaInicio}
                                onChange={(e) => setForm({ ...form, fechaInicio: e.target.value })}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className="mb-1">Fecha de fin</label>
                            <input
                                type="date"
                                className="p-2 border border-gray-300"
                                value={form.fechaFin}
                                onChange={(e) => setForm({ ...form, fechaFin: e.target.value })}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className="mb-1">Huéspedes</label>
                            <input
                                type="number"
                                className="p-2 border border-gray-300"
                                min={1}
                                value={form.cantHuespedes}
                                onChange={(e) => setForm({ ...form, cantHuespedes: parseInt(e.target.value) })}
                            />
                        </div>
                    </div>

                    <div className={`${styles.modalButtons} mt-6`}>
                        <button onClick={handleModificar} disabled={loading}>Guardar</button>
                        <button onClick={onClose} style={{ backgroundColor: 'gray' }}>Cerrar</button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );

}
