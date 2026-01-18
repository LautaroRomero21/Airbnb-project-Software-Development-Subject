'use client';

import { useState } from 'react';
import { FaWifi, FaDog, FaTv, FaUtensils, FaUsers } from 'react-icons/fa';
import styles from '@/styles/alojamientos/AlojamientoCard.module.css';
import { obtenerSimboloMoneda } from '@/utils/obtenerSimboloMoneda';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function AlojamientoCard({ alojamiento, reverse = false }) {
    const {
        _id, nombre, descripcion, fotos,
        precioPorNoche, moneda, cantHuespedesMax, caracteristicas
    } = alojamiento;

    const imagenes = fotos?.map(f => f.path) || ['/placeholder.jpg'];
    const [index, setIndex] = useState(0);
    const router = useRouter();

    const irADetalle = () => {
        router.push(`/alojamientos/${_id}`);
    };
    const iconosCaracteristicas = {
        WIFI: <FaWifi />,
        MASCOTAS_PERMITIDAS: <FaDog />,
        TV: <FaTv />,
        COCINA: <FaUtensils />
    };

    const cambiarImagen = (dir) => {
        setIndex(i => dir === 'prev'
            ? (i === 0 ? imagenes.length - 1 : i - 1)
            : (i === imagenes.length - 1 ? 0 : i + 1)
        );
    };

    const cardClasses = reverse
        ? `${styles.card} ${styles.reverse}`
        : styles.card;

    return (
        <motion.div
            className={cardClasses}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            <div className={styles.imagenWrapper}>
                <AnimatePresence mode="wait">
                    <motion.img
                        key={imagenes[index]}
                        src={imagenes[index]}
                        alt={nombre}
                        className={styles.imagen}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    />
                </AnimatePresence>

                {imagenes.length > 1 && (
                    <>
                        <button
                            className={`${styles.flechaCircular} ${styles.izq}`}
                            onClick={() => cambiarImagen('prev')}
                        >
                            ‹
                        </button>
                        <button
                            className={`${styles.flechaCircular} ${styles.der}`}
                            onClick={() => cambiarImagen('next')}
                        >
                            ›
                        </button>
                    </>
                )}
            </div>

            <div className={styles.contenido}>
                <h2 className={styles.titulo}>{nombre.toUpperCase()}</h2>
                <p className={styles.descripcion}>{descripcion}</p>

                <a href={`/alojamientos/${_id}`} className={styles.learnMore}>
                    VER DETALLE <span>→</span>
                </a>

                <div className={styles.capacidad}>
                    <FaUsers /> <span>Máx. {cantHuespedesMax} huéspedes</span>
                </div>

                <div className={styles.caracteristicas}>
                    {caracteristicas.map((car, i) => (
                        <div className={styles.icono} key={i}>
                            {iconosCaracteristicas[car] || <FaUsers />}
                            <span>{car.replace(/_/g, ' ')}</span>
                        </div>
                    ))}
                </div>

                <div className={styles.precio}>
                    {obtenerSimboloMoneda(moneda)}
                    <span className={styles.precioValor}>{precioPorNoche}</span>
                    <span className={styles.porNoche}> / noche</span>
                </div>

                <button className={styles.boton} onClick={irADetalle}>
                    RESERVAR ↓
                </button>

            </div>
        </motion.div>
    );
}
