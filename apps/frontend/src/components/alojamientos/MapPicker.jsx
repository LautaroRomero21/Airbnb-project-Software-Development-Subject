'use client';

import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import styles from '../../styles/alojamientos/MapPicker.module.css';

export default function MapPicker({ initialPosition = [-34.6037, -58.3816], initialRadius = 5000, onClose }) {
    useEffect(() => {
        const mapContainer = document.getElementById('map');
        if (mapContainer && mapContainer._leaflet_id) {
            mapContainer._leaflet_id = null;
        }

        const map = L.map('map').setView(initialPosition, 13);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        let center = null;
        let circle = null;
        let drawing = false;

        const onMapClick = (e) => {
            if (!drawing) {
                center = e.latlng;
                drawing = true;

                if (circle) {
                    circle.remove();
                }

                circle = L.circle(center, { radius: 1000 }).addTo(map);
            } else {
                drawing = false;
                const radius = circle.getRadius();

                localStorage.setItem('mapSelection', JSON.stringify({
                    latitud: center.lat,
                    longitud: center.lng,
                    radioKm: Math.round(radius / 1000),
                }));

                center = null;
            }
        };

        const onMouseMove = (e) => {
            if (drawing && center && circle) {
                const radius = center.distanceTo(e.latlng);
                circle.setRadius(radius);
            }
        };

        map.on('click', onMapClick);
        map.on('mousemove', onMouseMove);

        return () => {
            map.off();
            map.remove();
        };
    }, []);

    return (
        <div className={styles.mapWrapper}>
            <div id="map" className={styles.mapContainer}></div>
            <button className={styles.closeButton} onClick={onClose}>✕</button>
        </div>
    );
}
