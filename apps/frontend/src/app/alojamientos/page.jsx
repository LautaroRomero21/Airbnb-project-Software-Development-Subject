'use client';

import { useEffect, useState } from 'react';
import { obtenerAlojamientos } from '@/services/AlojamientosService';
import Navbar from '@/components/NavBar/NavBar';
import Banner from '@/components/alojamientos/Banner';
import FilterBar from '@/components/alojamientos/FilterBar';
import AlojamientoCard from '@/components/alojamientos/AlojamientoCard';
import styles from '../../styles/alojamientos/Alojamiento.module.css';
import dynamic from 'next/dynamic';
import { FiSliders } from 'react-icons/fi';
import ProtectedRoute from '@/components/Auth/ProtectedRoute';

export default function AlojamientosPage() {
    const [apiFiltros, setApiFiltros] = useState({
        pais: '',
        ciudad: '',
        minPrecio: '',
        maxPrecio: '',
        capacidad: '',
        caracteristicas: [],
        moneda: '',
        latitud: '',
        longitud: '',
        radioKm: '',
        fechaInicio: '',
        fechaFin: ''
    });
    const [formFiltros, setFormFiltros] = useState({ ...apiFiltros });
    const [alojamientos, setAlojamientos] = useState([]);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);
    const [mostrarMapa, setMostrarMapa] = useState(false);
    const [filtrosMobileAbierto, setFiltrosMobileAbierto] = useState(false);
    const MapPicker = dynamic(() => import('@/components/alojamientos/MapPicker'), { ssr: false });

    useEffect(() => {
        const fetchAlojamientos = async () => {
            setLoading(true);
            try {
                const rawParams = Object.fromEntries(
                    Object.entries(apiFiltros)
                        .filter(([_, v]) => v !== '' && !(Array.isArray(v) && v.length === 0))
                );

                const params = {
                    ...rawParams,
                    caracteristicas: rawParams.caracteristicas?.join(',')
                };

                const { resultados, total: tot } = await obtenerAlojamientos(params, page, 10);
                setAlojamientos(resultados);
                setTotal(tot);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAlojamientos();
    }, [apiFiltros, page]);

    const totalPages = Math.ceil(total / 10);

    const handleFormChange = (key, value) => {
        setFormFiltros(prev => ({ ...prev, [key]: value }));
    };

    const handleToggleFeat = (feat) => {
        setFormFiltros(prev => {
            const arr = prev.caracteristicas.includes(feat)
                ? prev.caracteristicas.filter(f => f !== feat)
                : [...prev.caracteristicas, feat];
            return { ...prev, caracteristicas: arr };
        });
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();

        let nuevosFiltros = { ...formFiltros };

        if (mostrarMapa) {
            const mapa = localStorage.getItem('mapSelection');
            if (mapa) {
                const { latitud, longitud, radioKm } = JSON.parse(mapa);
                nuevosFiltros = { ...nuevosFiltros, latitud, longitud, radioKm };
                localStorage.removeItem('mapSelection');
            }
        } else {
            nuevosFiltros.latitud = '';
            nuevosFiltros.longitud = '';
            nuevosFiltros.radioKm = '';
        }

        setFormFiltros(nuevosFiltros);
        setApiFiltros(nuevosFiltros);
        setPage(1);
        setFiltrosMobileAbierto(false);
    };

    return (
        <ProtectedRoute>
            <>
                <Navbar modoClaro />

                <div className={styles.bannerWrapper}>
                    <Banner />
                    {/* Botón FILTRAR SOLO en mobile */}
                    <div className={styles.filtrarBtnMobile}>
                        <button
                            className={styles.filtrarBtn}
                            onClick={() => setFiltrosMobileAbierto(true)}
                        >
                            <FiSliders className={styles.icon} />
                            Filtrar
                        </button>
                    </div>


                    {/* FilterBar SOLO en desktop */}
                    <div className={styles.desktopOnly}>
                        <FilterBar
                            filtros={formFiltros}
                            onChange={handleFormChange}
                            onSubmit={handleFormSubmit}
                            onUbicacionClick={() => setMostrarMapa(true)}
                            selectedCaracts={formFiltros.caracteristicas}
                            onToggleCaract={handleToggleFeat}
                        />
                    </div>

                </div>

                {/* Modal de filtros en mobile */}
                {filtrosMobileAbierto && (
                    <div className="fixed inset-0 z-50 bg-white dark:bg-black overflow-y-auto p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h1 className="text-xl font-semibold">Filtros</h1>
                            <button
                                className="text-gray-600 dark:text-gray-300 text-2xl"
                                onClick={() => setFiltrosMobileAbierto(false)}
                            >
                                ✕
                            </button>
                        </div>

                        <FilterBar
                            filtros={formFiltros}
                            onChange={handleFormChange}
                            onSubmit={handleFormSubmit}
                            onUbicacionClick={() => {
                                setMostrarMapa(true);
                                setFiltrosMobileAbierto(false);
                            }}
                            selectedCaracts={formFiltros.caracteristicas}
                            onToggleCaract={handleToggleFeat}
                            esModal={true}
                        />

                    </div>
                )}

                {/* Mapa para seleccionar ubicación */}
                {mostrarMapa && (
                    <MapPicker
                        initialPosition={[-34.6037, -58.3816]}
                        initialRadius={5000}
                        onSelection={(ubicacion) => {
                            setFormFiltros(prev => ({
                                ...prev,
                                ...ubicacion
                            }));
                            setMostrarMapa(false);
                        }}
                        onClose={() => setMostrarMapa(false)}
                    />
                )}

                {/* Resultados */}
                <section className={styles.container}>
                    {loading ? (
                        <p className={styles.loading}>Cargando alojamientos...</p>
                    ) : alojamientos.length > 0 ? (
                        <>
                            <div className={styles.listado}>
                                {alojamientos.map((aloj, idx) => (
                                    <AlojamientoCard
                                        key={aloj._id}
                                        alojamiento={aloj}
                                        reverse={idx % 2 === 1}
                                    />
                                ))}
                            </div>
                            <div className={styles.paginacion}>
                                <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>◀</button>
                                <span>Página {page} de {totalPages}</span>
                                <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>▶</button>
                            </div>
                        </>
                    ) : (
                        <p className={styles.loading}>No se encontraron resultados</p>
                    )}
                </section>
            </>
        </ProtectedRoute>
    );
}
