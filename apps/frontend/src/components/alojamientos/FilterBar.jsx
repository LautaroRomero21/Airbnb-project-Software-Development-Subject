'use client';

import React, { useState, useEffect, useMemo } from 'react';
import styles from '../../styles/alojamientos/FilterBar.module.css';
import ubicaciones from '@/utils/ubicaciones.json';
import caracteristicas from '@/utils/caracteristicas.json';

export default function FilterBar({
    filtros,
    onChange,
    onSubmit,
    onUbicacionClick,
    selectedCaracts,
    onToggleCaract,
    esModal = false
}) {
    const [range, setRange] = useState([
        Number(filtros.minPrecio) || 0,
        Number(filtros.maxPrecio) || 5000
    ]);
    const [showCaractDropdown, setShowCaractDropdown] = useState(false);


    useEffect(() => {
        setRange([
            Number(filtros.minPrecio) || 0,
            Number(filtros.maxPrecio) || 5000
        ]);
    }, [filtros.minPrecio, filtros.maxPrecio]);

    const handleRangeChange = (idx, value) => {
        setRange(prev => {
            const newRange = [...prev];
            if (idx === 0) newRange[0] = Math.min(value, prev[1]);
            else newRange[1] = Math.max(value, prev[0]);
            return newRange;
        });
    };

    const handleRangeChangeEnd = () => {
        onChange('minPrecio', range[0]);
        onChange('maxPrecio', range[1]);
    };

    const ciudadesDisponibles = useMemo(() => {
        return ubicaciones.ciudades[filtros.pais] || [];
    }, [filtros.pais]);

    return (
        <form onSubmit={onSubmit} className={styles.wrapper}>
            {/* ubicacion */}
            <div className={styles.field} style={{ textAlign: 'center', margin: '1.5rem 0' }}>
                <button
                    type="button"
                    className={styles.buscarBtn}
                    onClick={onUbicacionClick}
                >
                    Ubicación
                </button>
            </div>



            {/* pais / ciudad / moneda */}
            <div className={styles.selectsGroup}>
                <div className={`${styles.field} ${styles.fieldSmall}`}>
                    <label htmlFor="pais" className={styles.label}>País</label>
                    <select
                        id="pais"
                        name="pais"
                        value={filtros.pais}
                        onChange={e => {
                            onChange('pais', e.target.value);
                            onChange('ciudad', '');
                        }}
                        className={styles.select}
                    >
                        <option value="">—</option>
                        {ubicaciones.paises.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                </div>

                <div className={`${styles.field} ${styles.fieldSmall}`}>
                    <label htmlFor="ciudad" className={styles.label}>Ciudad</label>
                    <select
                        id="ciudad"
                        name="ciudad"
                        value={filtros.ciudad}
                        onChange={e => onChange('ciudad', e.target.value)}
                        className={styles.select}
                        disabled={!filtros.pais}
                    >
                        <option value="">—</option>
                        {ciudadesDisponibles.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>

                <div className={`${styles.field} ${styles.fieldSmall}`}>
                    <label htmlFor="moneda" className={styles.label}>Moneda</label>
                    <select
                        id="moneda"
                        name="moneda"
                        value={filtros.moneda}
                        onChange={e => onChange('moneda', e.target.value)}
                        className={styles.select}
                    >
                        <option value="">—</option>
                        {ubicaciones.monedas.map(m => (
                            <option key={m.value} value={m.value}>{m.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Precio */}
            <div className={`${styles.field} ${styles.fieldWide}`}>
                <label className={styles.label}>Precio</label>
                <div className={styles.rangeContainer}>
                    <input
                        type="range" min="0" max="5000" step="1"
                        value={range[0]}
                        onChange={e => handleRangeChange(0, Number(e.target.value))}
                        onMouseUp={handleRangeChangeEnd}
                        onTouchEnd={handleRangeChangeEnd}
                        className={styles.thumbLeft}
                    />
                    <input
                        type="range" min="0" max="5000" step="1"
                        value={range[1]}
                        onChange={e => handleRangeChange(1, Number(e.target.value))}
                        onMouseUp={handleRangeChangeEnd}
                        onTouchEnd={handleRangeChangeEnd}
                        className={styles.thumbRight}
                    />
                    <div className={styles.sliderTrack}>
                        <div
                            className={styles.sliderRange}
                            style={{
                                left: `${(range[0] / 5000) * 100}%`,
                                width: `${((range[1] - range[0]) / 5000) * 100}%`
                            }}
                        />
                    </div>
                </div>
                <div className={styles.rangeValues}>
                    <span>${range[0]}</span>
                    <span>${range[1]}</span>
                </div>
            </div>

            {/* Fechas */}
            <div className={styles.field}>
                <label htmlFor="fechaEntrada" className={styles.label}>Entrada</label>
                <input
                    id="fechaEntrada"
                    name="fechaInicio"
                    type="date"
                    value={filtros.fechaInicio || ''}
                    onChange={e => onChange('fechaInicio', e.target.value)}
                    className={styles.input}
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="fechaSalida" className={styles.label}>Salida</label>
                <input
                    id="fechaSalida"
                    name="fechaFin"
                    type="date"
                    value={filtros.fechaFin || ''}
                    onChange={e => onChange('fechaFin', e.target.value)}
                    className={styles.input}
                />
            </div>



            {/* caracteristicas */}
            <div className={`${styles.field} ${styles.fieldMedium}`}>
                <label className={styles.label}>Características</label>
                <div className={styles.multiSelectContainer}>
                    <div
                        className={styles.multiSelectDisplay}
                        onClick={() => setShowCaractDropdown(!showCaractDropdown)}
                    >
                        {selectedCaracts.length > 0
                            ? selectedCaracts.join(', ').replace(/_/g, ' ')
                            : 'Seleccionar'}
                    </div>

                    {showCaractDropdown && (
                        <div className={styles.multiSelectDropdown}>
                            {caracteristicas.caracteristicas.map(caract => (
                                <label key={caract} className={styles.multiSelectItem}>
                                    <input
                                        type="checkbox"
                                        checked={selectedCaracts.includes(caract)}
                                        onChange={() => onToggleCaract(caract)}
                                    />
                                    {caract.replace(/_/g, ' ')}
                                </label>
                            ))}
                        </div>
                    )}
                </div>
            </div>




            {/* Buscar */}
            <div className={styles.buscarWrapper}>
                <button type="submit" className={styles.buscarBtn}>
                    BUSCAR
                </button>
            </div>
        </form>
    );
}
