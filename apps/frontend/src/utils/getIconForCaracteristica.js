import {
    FaWifi,
    FaSwimmingPool,
    FaDog,
    FaCoffee,
    FaParking,
    FaDumbbell,
    FaSnowflake,
    FaUtensils,
    FaTv,
    FaFire
} from 'react-icons/fa';

export function getIconForCaracteristica(nombre) {
    const map = {
        WIFI: <FaWifi />,
        PISCINA: <FaSwimmingPool />,
        MASCOTAS_PERMITIDAS: <FaDog />,
        DESAYUNO_INCLUIDO: <FaCoffee />,
        ESTACIONAMIENTO: <FaParking />,
        GIMNASIO: <FaDumbbell />,
        AIRE_ACONDICIONADO: <FaSnowflake />,
        COCINA: <FaUtensils />,
        TV: <FaTv />,
        CALEFACCION: <FaFire />
    };

    return map[nombre] || null;
}
