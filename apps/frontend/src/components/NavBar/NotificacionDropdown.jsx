'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { obtenerNotificaciones } from '../../services/NotificacionService.js';
import { marcarComoLeida } from '../../services/NotificacionService.js';

export default function NotificationDropdown({ userId }) {
    const [notificaciones, setNotificaciones] = useState([]);
    const [expandidaId, setExpandidaId] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await obtenerNotificaciones(userId);
                setNotificaciones(data);
            } catch (error) {
                console.error('Error al obtener notificaciones:', error);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, 30000);
        return () => clearInterval(interval);
    }, [userId]);

    const handleClick = async (noti) => {
        const yaExpandida = expandidaId === noti._id;
        setExpandidaId(yaExpandida ? null : noti._id);
        if (!noti.leida && !yaExpandida) {
            try {
                await marcarComoLeida(noti._id);
                setNotificaciones((prev) =>
                    prev.map((n) => (n._id === noti._id ? { ...n, leida: true } : n))
                );
            } catch (e) {
                console.error('Error al marcar como leída', e);
            }
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="w-80 max-w-[90vw] sm:w-96 bg-white dark:bg-[#1a1a1a] border border-[var(--foreground)] shadow-md overflow-y-auto max-h-96"
            >
                <div className="p-4">
                    <h2 className="text-base font-semibold mb-3 border-b pb-2 text-black dark:text-white">
                        Notificaciones
                    </h2>
                    {notificaciones.length === 0 ? (
                        <p className="text-sm text-gray-500">No hay notificaciones</p>
                    ) : (
                        notificaciones.map((n) => {
                            const esExpandida = n._id === expandidaId;
                            const baseClasses = `transition-all duration-200 cursor-pointer px-4 py-3 mb-2 border-l-2`;

                            return (
                                <div
                                    key={n._id}
                                    onClick={() => handleClick(n)}
                                    className={`${baseClasses} ${n.leida
                                        ? 'bg-white hover:bg-gray-100 dark:bg-[#1a1a1a] dark:hover:bg-[#2a2a2a] border-l-transparent'
                                        : 'bg-[#FFF7EB] hover:bg-[#FFEACC] border-l-4 border-[var(--accent)]'
                                        }`}
                                >
                                    <div className={`text-sm ${n.leida ? 'text-gray-700 dark:text-gray-300' : 'text-[var(--accent)] font-medium'}`}>
                                        {esExpandida
                                            ? n.mensaje
                                            : (n.mensaje || 'Notificación').slice(0, 60) + (n.mensaje?.length > 60 ? '...' : '')}
                                    </div>
                                    <div className="text-xs text-gray-500 mt-1">
                                        {new Date(n.fechaAlta).toLocaleString()}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </motion.div>
        </AnimatePresence>

    );
}
