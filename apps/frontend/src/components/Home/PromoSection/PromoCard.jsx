'use client';

import { useRouter } from 'next/navigation';
import styles from '../../../styles/components/PromoCard.module.css';
import { Star, Users } from 'lucide-react';

export default function PromoCard({ alojamiento }) {
    const { _id, nombre, descripcion, fotos, precioPorNoche, cantHuespedesMax } = alojamiento;
    const router = useRouter();

    return (
        <div
            className={styles.card}
            onClick={() => router.push(`/alojamientos/${_id}`)}
            role="button"
        >
            <div className={styles.imageWrapper}>
                <img
                    src={fotos?.[0]?.path || 'https://via.placeholder.com/400x300?text=Sin+imagen'}
                    alt={`Imagen de ${nombre}`}
                    className={styles.image}
                />
            </div>

            <div className={styles.info}>
                <p className={styles.category}>Alojamiento destacado</p>
                <h4 className={styles.title}>{nombre}</h4>
                <p className={styles.price}>${precioPorNoche} <span>/ noche</span></p>

                <div className={styles.footer}>
                    <span className={styles.guests}>
                        <Users size={16} strokeWidth={1.5} /> {cantHuespedesMax} huéspedes
                    </span>
                    <span className={styles.stars}>
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} fill="var(--accent)" stroke="none" />
                        ))}
                    </span>
                </div>
            </div>
        </div>
    );
}
