'use client';

import { useEffect, useState, useRef } from 'react';
import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';
import { Spanish } from 'flatpickr/dist/l10n/es.js';
import { obtenerFechasOcupadasPorAlojamiento } from '@/services/AlojamientosService';
import styles from '../../../styles/alojamientos/detalle/CalendarioDisponibilidad.module.css';

export default function CalendarioDisponibilidad({ alojamientoId, onChange, reloadTrigger }) {
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [fechasOcupadas, setFechasOcupadas] = useState([]);
    const inputRef = useRef(null);

    useEffect(() => {
        if (!alojamientoId) return;

        const cargarFechas = async () => {
            try {
                const res = await obtenerFechasOcupadasPorAlojamiento(alojamientoId);
                setFechasOcupadas(res.fechasOcupadas || []);
            } catch (err) {
                console.error('Error al cargar fechas ocupadas:', err);
            }
        };

        cargarFechas();
    }, [alojamientoId, reloadTrigger]);

    useEffect(() => {
        if (typeof onChange === 'function') {
            onChange({ startDate, endDate });
        }
    }, [startDate, endDate]);

    useEffect(() => {
        if (!inputRef.current) return;

        const calendar = flatpickr(inputRef.current, {
            mode: "range",
            dateFormat: "Y-m-d",
            locale: Spanish,
            minDate: "today",
            disable: [
                function(date) {
                    return fechasOcupadas.includes(
                        date.toISOString().split('T')[0]
                    );
                }
            ],
            onChange: function(selectedDates) {
                const [start, end] = selectedDates;
                setStartDate(start);
                setEndDate(end || null);
            }
        });

        return () => {
            calendar.destroy();
        };
    }, [fechasOcupadas]);

    return (
        <div className={styles.wrapper}>
            <input
                type="text"
                placeholder="Selecciona un rango de fechas"
                ref={inputRef}
                className={styles.flatpickrInput}
                readOnly
            />
        </div>
    );
}