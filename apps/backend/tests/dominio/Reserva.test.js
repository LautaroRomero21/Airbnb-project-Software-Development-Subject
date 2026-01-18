import { Reserva } from '../../models/entities/Reserva/Reserva.js';
import { EstadoReserva } from '../../enums/EstadoReserva.js';
import { RangoFechas } from '../../models/entities/Reserva/RangoFechas.js';

describe('Reserva', () => {
    it('debería crear una reserva válida', () => {
        const huesped = { id: 1, nombre: 'Huésped Test' };
        const rangoFechas = new RangoFechas(new Date('2025-05-01'), new Date('2025-05-07'));
        const reserva = new Reserva(huesped, 2, {}, rangoFechas, 100);

        expect(reserva.huesped).toBe(huesped);
        expect(reserva.estado).toBe(EstadoReserva.PENDIENTE);
    });

    it('debería arrojar error si el huésped es nulo', () => {
        const rangoFechas = new RangoFechas(new Date('2025-05-01'), new Date('2025-05-07'));
        expect(() => new Reserva(null, 2, {}, rangoFechas, 100)).toThrow('El huésped es obligatorio.');
    });

    it('debería arrojar error si la cantidad de huéspedes es menor o igual a cero', () => {
        const huesped = { id: 1, nombre: 'Huésped Test' };
        const rangoFechas = new RangoFechas(new Date('2025-05-01'), new Date('2025-05-07'));
        expect(() => new Reserva(huesped, 0, {}, rangoFechas, 100)).toThrow('La cantidad de huéspedes debe ser un número positivo.');
    });

    it('debería cambiar el estado de la reserva', () => {
        const huesped = { id: 1, nombre: 'Huésped Test' };
        const rangoFechas = new RangoFechas(new Date('2025-05-01'), new Date('2025-05-07'));
        const reserva = new Reserva(huesped, 2, {}, rangoFechas, 100);
        reserva.cambiarEstado(EstadoReserva.CONFIRMADA);

        expect(reserva.estado).toBe(EstadoReserva.CONFIRMADA);
    });
});
