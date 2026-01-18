// app/login/page.jsx
'use client';

import { motion } from 'framer-motion';
import LoginForm from '@/components/Login/LoginForm';
import styles from '../styles/login/Login.module.css';

export default function LoginPage() {
    return (
        <div className={styles.loginPageWrapper}>
            <div className={styles.container}>
                <motion.div
                    className={styles.imageSection}
                    initial={{ x: '-100%' }}
                    animate={{ x: 0 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                >
                    <div className={styles.bannerText}>
                        <img
                            src="/images/birbnb.png"
                            alt="Birbnb"
                            style={{ maxWidth: '350px', marginBottom: '1rem' }}
                        />
                        <h1>Tu viaje comienza acá</h1>
                        <p>Explorá destinos únicos, anfitriones confiables y experiencias inolvidables.</p>
                    </div>
                </motion.div>

                <motion.div
                    className={styles.formSection}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                >
                    <h1 className={styles.title}>Iniciar Sesión</h1>
                    <LoginForm />
                </motion.div>
            </div>
        </div>
    );
}
