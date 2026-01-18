'use client';

import { useEffect, useRef, useState } from 'react';
import PromoCard from './PromoCard';
import { obtenerAlojamientosDestacados } from '@/services/AlojamientosService';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function PromoSection() {
    const [alojamientos, setAlojamientos] = useState([]);
    const [loading, setLoading] = useState(true);
    const scrollRef = useRef(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(false);

    useEffect(() => {
        const fetchDestacados = async () => {
            try {
                const data = await obtenerAlojamientosDestacados(10);
                setAlojamientos(data);
            } catch (err) {
                console.error('Error al cargar alojamientos destacados:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchDestacados();
    }, []);

    // Detectar visibilidad de flechas
    useEffect(() => {
        const handleScroll = () => {
            const el = scrollRef.current;
            if (!el) return;
            setShowLeftArrow(el.scrollLeft > 0);
            setShowRightArrow(el.scrollLeft + el.offsetWidth < el.scrollWidth - 1);
        };

        const el = scrollRef.current;
        if (el) {
            handleScroll(); // inicial
            el.addEventListener('scroll', handleScroll);
        }
        return () => {
            if (el) el.removeEventListener('scroll', handleScroll);
        };
    }, [alojamientos]);

    const scroll = (direction) => {
        if (!scrollRef.current) return;
        const amount = direction === 'left' ? -300 : 300;
        scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    };

    return (
        <section className="relative py-2 px-4">
            <div className="flex items-center justify-center sm:h-40">
                <h3 className="text-4xl font-bold text-center">
                    ¿Buscás el alojamiento perfecto?
                </h3>
            </div>

            {loading ? (
                <p className="text-lg">Cargando alojamientos...</p>
            ) : (
                <div className="relative">
                    {/* Flecha izquierda */}
                    {showLeftArrow && (
                        <button
                            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-1 shadow hover:bg-gray-100"
                            onClick={() => scroll('left')}
                            aria-label="Scroll Left"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            <ChevronLeft size={20} />
                        </button>
                    )}

                    {/* Carrusel */}
                    <div
                        ref={scrollRef}
                        className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth px-6"
                    >
                        {alojamientos.map((a) => (
                            <PromoCard key={a._id} alojamiento={a} />
                        ))}
                    </div>

                    {/* Flecha derecha */}
                    {showRightArrow && (
                        <button
                            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-1 shadow hover:bg-gray-100"
                            onClick={() => scroll('right')}
                            aria-label="Scroll Right"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            <ChevronRight size={20} />
                        </button>
                    )}
                </div>
            )}
        </section>
    );
}
