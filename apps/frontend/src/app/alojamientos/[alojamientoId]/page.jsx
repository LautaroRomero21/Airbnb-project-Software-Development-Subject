'use client';

import { useEffect, useState, useRef, useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { UsuarioContext } from '@/context/UsuarioContext';
import { obtenerAlojamientoPorId } from '@/services/AlojamientosService';
import { crearReserva } from '@/services/ReservasService';
import { obtenerSimboloMoneda } from '@/utils/obtenerSimboloMoneda';
import { getIconForCaracteristica } from '@/utils/getIconForCaracteristica';
import { FaUserFriends, FaMapMarkerAlt, FaDoorOpen, FaDoorClosed } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { Modal } from 'antd';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import styles from '../../../styles/alojamientos/detalle/AlojamientoDetalle.module.css';
import Navbar from '@/components/NavBar/NavBar';
import CalendarioDisponibilidad from '@/components/alojamientos/detalle/CalendarioDisponibilidad';
import MapaUbicacion from '@/components/alojamientos/detalle/MapUbicacion';
import ProtectedRoute from '@/components/Auth/ProtectedRoute';
import { differenceInDays } from 'date-fns';

export default function DetalleAlojamientoPage() {
  const { usuario } = useContext(UsuarioContext);
  const { alojamientoId } = useParams();
  const router = useRouter();

  const [alojamiento, setAlojamiento] = useState(null);
  const [fotoActual, setFotoActual] = useState(0);
  const [cantHuespedes, setCantHuespedes] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [mostrarConfirmModal, setMostrarConfirmModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [reloadCalendario, setReloadCalendario] = useState(0);

  const galeriaRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  useEffect(() => {
    if (!alojamientoId) return;
    async function fetchData() {
      try {
        const data = await obtenerAlojamientoPorId(alojamientoId);
        setAlojamiento(data);
      } catch (error) {
        console.error('Error al obtener alojamiento:', error);
      }
    }
    fetchData();
  }, [alojamientoId]);

  if (!alojamiento) return <div className={styles.loading}>Cargando alojamiento...</div>;

  const simbolo = obtenerSimboloMoneda(alojamiento.moneda);

  const cambiarFoto = (dir) => {
    setFotoActual((prev) => {
      const total = alojamiento.fotos.length;
      return dir === 'prev' ? (prev - 1 + total) % total : (prev + 1) % total;
    });
  };

  const handleMouseDown = (e) => {
    isDragging.current = true;
    galeriaRef.current.classList.add(styles.dragging);
    startX.current = e.pageX - galeriaRef.current.offsetLeft;
    scrollLeft.current = galeriaRef.current.scrollLeft;
  };

  const handleMouseLeave = () => (isDragging.current = galeriaRef.current.classList.remove(styles.dragging));
  const handleMouseUp = () => (isDragging.current = galeriaRef.current.classList.remove(styles.dragging));
  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - galeriaRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    galeriaRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const handleReservar = () => {
    const cantidad = parseInt(cantHuespedes);
    if (!cantHuespedes || isNaN(cantidad) || cantidad < 1) return toast.error('Ingresá una cantidad válida.');
    if (cantidad > alojamiento.cantHuespedesMax) return toast.error('Supera el máximo permitido.');
    if (!startDate || !endDate) return toast.error('Seleccioná un rango de fechas.');
    setMostrarConfirmModal(true);
  };

  const confirmarReserva = async () => {
    try {
      setLoading(true);
      const payload = {
        alojamientoId: alojamiento._id,
        huespedId: usuario.id,
        fechaInicio: format(startDate, 'yyyy-MM-dd'),
        fechaFin: format(endDate, 'yyyy-MM-dd'),
        cantHuespedes: parseInt(cantHuespedes)
      };
      await crearReserva(payload);
      toast.success('Reserva realizada correctamente.', {
        className: 'toast-custom',
        autoClose: 2000,
        hideProgressBar: false,
      });
      setMostrarConfirmModal(false);
      setReloadCalendario((prev) => prev + 1);
      setTimeout(() => router.push('/reservas/historial'), 500);
    } catch (error) {
      toast.error(error?.response?.data?.mensaje || 'Error al crear la reserva.');
    } finally {
      setLoading(false);
    }
  };
  const calcularPrecioTotal = (startDate, endDate, precioPorNoche) => {
    if (!startDate || !endDate) return 0;

    const diferenciaEnMs = new Date(endDate) - new Date(startDate);
    const diferenciaEnDias = diferenciaEnMs / (1000 * 60 * 60 * 24);

    // Redondear a 2 decimales para formato monetario
    return Math.round(diferenciaEnDias * precioPorNoche * 100) / 100;
  };
  const formatearEstadia = (startDate, endDate) => {
    if (!startDate || !endDate) return null;
    const fechaInicio = format(startDate, 'dd MMM');
    const fechaFin = format(endDate, 'dd MMM');
    const noches = differenceInDays(endDate, startDate);

    return noches
  };




  return (
    <ProtectedRoute>
      <div className={styles.pageBackground}>
        <Navbar />
        <main className={styles.container}>
          {/* Estructura Principal Responsive */}
          <div className={styles.layoutContainer}>
            {/* Galería de Fotos (Primera en movil) */}
            <section className={styles.gallerySection}>
              <div className={styles.carrusel}>
                <div className={styles.galeria} ref={galeriaRef} onMouseDown={handleMouseDown} onMouseLeave={handleMouseLeave} onMouseUp={handleMouseUp} onMouseMove={handleMouseMove} >
                  {alojamiento.fotos.map((foto, i) => (
                    <div key={foto.path || i} className={styles.imagen}>
                      <img
                        src={foto.path}
                        alt={foto.descripcion || `Miniatura ${i + 1}`}
                        className={`${styles.thumb} ${fotoActual === i ? styles.thumbSeleccionada : ''}`}
                        onClick={() => setFotoActual(i)}
                        onDragStart={(e) => e.preventDefault()}
                      />
                    </div>
                  ))}

                </div>
                <button className={styles.flecha} onClick={() => cambiarFoto('prev')}>‹</button>
                <div className={styles.mainpreview}>

                  <AnimatePresence mode="wait">
                    <motion.img
                      key={alojamiento.fotos[fotoActual]?.path}
                      src={alojamiento.fotos[fotoActual]?.path}
                      alt={`Foto ${fotoActual + 1}`}
                      className={styles.mainImage}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    />
                  </AnimatePresence>
                </div>


                <button className={styles.flecha} onClick={() => cambiarFoto('next')}>›</button>

              </div>
            </section>

            {/* Sección de Reserva (Segunda en movil) */}
            <section className={styles.bookingSection}>
              <div className={styles.bookingCard}>
                <h2 className={styles.sectionTitle}>Reservar Ahora</h2>

                {/* Selector de Fechas */}
                <div className={styles.dateSelector}>
                  <CalendarioDisponibilidad
                    alojamientoId={alojamiento._id}
                    onChange={({ startDate, endDate }) => {
                      setStartDate(startDate);
                      setEndDate(endDate);
                    }}
                  />
                  {startDate && endDate && (
                    <div className={styles.selectedDates}>
                      <span>{format(startDate, 'dd/MM/yyyy')}</span>
                      <span className={styles.dateSeparator}>→</span>
                      <span>{format(endDate, 'dd/MM/yyyy')}</span>
                      <span className={styles.nightsCount}>({differenceInDays(endDate, startDate) || 1} noches)</span>
                    </div>
                  )}
                </div>

                {/* Selector de Huospedes */}
                <div className={styles.guestsSelector}>
                  <label htmlFor="cantHuespedes">Huéspedes:</label>
                  <input
                    type="number"
                    id="cantHuespedes"
                    min={1}
                    max={alojamiento.cantHuespedesMax}
                    value={cantHuespedes}
                    onChange={(e) => setCantHuespedes(e.target.value)}
                    className={styles.guestsInput}
                  />
                </div>

                {/* Resumen de Precios */}
                <div className={styles.priceSummary}>
                  <div className={styles.priceRow}>
                    <span>Precio por noche:</span>
                    <span>{`${simbolo} ${alojamiento.precioPorNoche}`}</span>
                  </div>
                  {startDate && endDate && (
                    <div className={styles.priceRow}>
                      <span>Total:</span>
                      <span className={styles.totalPrice}>
                        {`${simbolo} ${calcularPrecioTotal(startDate, endDate, alojamiento.precioPorNoche)}`}
                      </span>
                    </div>
                  )}
                </div>

                {/* Boton de Reserva */}
                <button
                  className={styles.bookButton}
                  onClick={handleReservar}
                  disabled={!startDate || !endDate || !cantHuespedes}
                >
                  CONFIRMAR RESERVA
                </button>
              </div>
            </section>

            {/* Informacion del Hotel (Tercera en movil) */}
            <section className={styles.infoSection}>
              <div className={styles.infoCard}>
                <h1 className={styles.hotelName}>{alojamiento.nombre}</h1>
                <p className={styles.hotelDescription}>{alojamiento.descripcion}</p>

                <div className={styles.detailsGrid}>
                  <div className={styles.detailItem}>
                    <FaUserFriends className={styles.detailIcon} />
                    <span>Capacidad: {alojamiento.cantHuespedesMax} personas</span>
                  </div>

                  <div className={styles.detailItem}>
                    <FaMapMarkerAlt className={styles.detailIcon} />
                    <span>{`${alojamiento.direccion.calle} ${alojamiento.direccion.altura}`}</span>
                  </div>

                  <div className={styles.detailItem}>
                    <FaDoorOpen className={styles.detailIcon} />
                    <span>Check-in: {alojamiento.horarioCheckIn}</span>
                  </div>

                  <div className={styles.detailItem}>
                    <FaDoorClosed className={styles.detailIcon} />
                    <span>Check-out: {alojamiento.horarioCheckOut}</span>
                  </div>
                </div>

                <div className={styles.featuresSection}>
                  <h3>Características:</h3>
                  <ul className={styles.featuresList}>
                    {alojamiento.caracteristicas.map((caract, idx) => (
                      <li key={idx}>
                        <span className={styles.featureIcon}>{getIconForCaracteristica(caract)}</span>
                        {caract.replaceAll('_', ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase())}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Mapa (ultimo en movil) */}
            <section className={styles.mapSection}>
              <h2 className={styles.sectionTitle}>Ubicación</h2>
              <div className={styles.mapContainer}>
                <MapaUbicacion
                  lat={alojamiento.direccion.lat}
                  lng={alojamiento.direccion.long}
                />
              </div>
            </section>
          </div>
        </main>

        {/* Modal de Confirmacion */}
        <Modal
          centered
          title="Confirmar Reserva"
          open={mostrarConfirmModal}
          onOk={confirmarReserva}
          onCancel={() => setMostrarConfirmModal(false)}
          okText="Confirmar"
          cancelText="Cancelar"
          confirmLoading={loading}
          className={styles.confirmationModal}
        >
          <div className={styles.modalContent}>
            <p>¿Confirmar reserva en <strong>{alojamiento.nombre}</strong>?</p>
            {startDate && endDate && (
              <div className={styles.reservationDetails}>
                <div className={styles.detailRow}>
                  <span>Fechas:</span>
                  <span>{format(startDate, 'dd/MM/yyyy')} - {format(endDate, 'dd/MM/yyyy')}</span>
                </div>
                <div className={styles.detailRow}>
                  <span>Duración:</span>
                  <span>{differenceInDays(endDate, startDate)} noches</span>
                </div>
                <div className={styles.detailRow}>
                  <span>Huéspedes:</span>
                  <span>{cantHuespedes}</span>
                </div>
                <div className={styles.detailRow}>
                  <span>Total:</span>
                  <span className={styles.finalPrice}>
                    {`${simbolo} ${calcularPrecioTotal(startDate, endDate, alojamiento.precioPorNoche)}`}
                  </span>
                </div>
              </div>
            )}
          </div>
        </Modal>
      </div>
    </ProtectedRoute>
  );
}