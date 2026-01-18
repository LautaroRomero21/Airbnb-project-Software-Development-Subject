import Image from 'next/image';
import styles from '../../styles/components/HeroSection.module.css';
import Navbar from '../NavBar/NavBar';
import { useRouter } from 'next/navigation';

export default function HeroSection() {
    const router = useRouter();

    return (
        <section className={styles.hero}>
            <div className={styles.overlay}>
                {/* Nav Bar */}
                <Navbar modoClaro />

                <div className={styles.heroContent}>
                    <div className={styles.heroTitle}>
                        <Image
                            src="/images/birbnb.png"
                            alt="Birbnb logo"
                            width={400}
                            height={120}
                            className={styles.logoHeroImg}
                            priority
                        />
                        <h2 className={styles.heroSubtitle}>Reservas de Alojamientos</h2>
                    </div>
                    <p className={styles.heroSubtitle}>
                        Elegí entre distintos tipos de alojamientos... ¡Las mejores vacaciones para vos!
                    </p>
                    <button
                        onClick={() => router.push('/alojamientos')}
                        className="mt-[30px]"
                    >
                        EXPLORAR ALOJAMIENTOS
                    </button>

                </div>
            </div>
        </section>
    );
}
