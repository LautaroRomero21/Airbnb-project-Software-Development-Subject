import { useEffect, useRef } from 'react';

export default function MapUbicacion({ lat, lng }) {
    const mapRef = useRef(null);
    const markerRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        let L;
        let markerIcon;

        const initMap = async () => {
            if (!lat || !lng) return;

            L = await import('leaflet');
            await import('leaflet/dist/leaflet.css');

            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }

            markerIcon = new L.Icon({
                iconUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png',
                iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png',
                shadowUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png',
                iconSize: [25, 41],
                iconAnchor: [12, 41],
                popupAnchor: [1, -34],
                shadowSize: [41, 41],
            });

            mapRef.current = L.map(containerRef.current, {
                center: [lat, lng],
                zoom: 13,
                zoomControl: true,
                scrollWheelZoom: true,
            });

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors',
            }).addTo(mapRef.current);

            markerRef.current = L.marker([lat, lng], { icon: markerIcon }).addTo(mapRef.current);
        };

        initMap();
    }, [lat, lng]);

    const volverAlPunto = () => {
        if (mapRef.current) {
            mapRef.current.setView([lat, lng], 13);
        }
    };

    return (
        <div style={{
            position: 'relative',
            display: 'block',
            width: '100%',
            maxWidth: '800px',
            height: 'auto',
            margin: '0 auto'
        }}
        >
            <div
                ref={containerRef}
                style={{ width: '100%', height: '482.53px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <button
                onClick={volverAlPunto}
                style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    zIndex: 1000,
                    backgroundColor: 'var(--accent)',
                    color: 'var(--background)',
                    padding: '0.5rem 1rem',
                    fontWeight: 'bold',
                    border: 'none',
                    cursor: 'pointer'
                }}
            >
                CENTRAR
            </button>
        </div>
    );
}
