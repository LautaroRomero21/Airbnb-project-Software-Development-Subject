'use client';

import styles from '../../styles/alojamientos/Banner.module.css';

export default function Banner({
    title = 'Explora Nuestros Alojamientos',
    subtitle = 'Encuentra el lugar perfecto para tus próximas vacaciones',
    imageUrl = '/images/prueba1.jpg'
}) {
    return (
        <div
            className={styles.banner}
            style={{ backgroundImage: `url(${imageUrl})` }}
        >
            <div className={styles.overlay} />
            <div className={styles.textContainer}>
                <h1 className={styles.title}>{title}</h1>
                <p className={styles.subtitle}>{subtitle}</p>
            </div>
        </div>
    );
}