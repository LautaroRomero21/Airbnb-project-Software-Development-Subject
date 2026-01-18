import { EstadoReserva } from '../../../enums/EstadoReserva.js';

export class Reserva {
    constructor(huesped, cantHuespedes, alojamiento, rangoFechas, precioPorNoche, estado = EstadoReserva.PENDIENTE) {
        if (!huesped) {
            throw new Error('El huésped es obligatorio.');
        }
        if (!alojamiento) {
            throw new Error('El alojamiento es obligatorio.');
        }
        if (!rangoFechas || !rangoFechas.esValido()) {
            throw new Error('El rango de fechas no es válido.');
        }
        if (isNaN(cantHuespedes) || cantHuespedes <= 0) {
            throw new Error('La cantidad de huéspedes debe ser un número positivo.');
        }
        if (isNaN(precioPorNoche) || precioPorNoche <= 0) {
            throw new Error('El precio por noche debe ser un número positivo.');
        }

        this.huesped = huesped;
        this.cantHuespedes = cantHuespedes;
        this.alojamiento = alojamiento;
        this.rangoFechas = rangoFechas;
        this.precioPorNoche = precioPorNoche;
        this.estado = estado;
        this.fechaAlta = new Date();
    }

    cambiarEstado(nuevoEstado) {
        this.estado = nuevoEstado;
    }
}