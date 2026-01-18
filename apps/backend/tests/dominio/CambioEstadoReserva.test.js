import { CambioEstadoReserva } from '../../models/entities/Reserva/CambioEstadoReserva.js';

describe('CambioEstadoReserva', () => {
    it('debería crear un cambio de estado válido', () => {
        const reserva = { id: 1, estado: 'PENDIENTE' };
        const usuario = { id: 1, nombre: 'Usuario Test' };
        const cambio = new CambioEstadoReserva('CONFIRMADA', reserva, usuario);

        expect(cambio.estado).toBe('CONFIRMADA');
        expect(cambio.reserva).toBe(reserva);
        expect(cambio.usuario).toBe(usuario);
    });

    it('debería arrojar error si el estado es nulo', () => {
        const reserva = { id: 1, estado: 'PENDIENTE' };
        const usuario = { id: 1, nombre: 'Usuario Test' };
        expect(() => new CambioEstadoReserva(null, reserva, usuario)).toThrow('El estado es obligatorio.');
    });

    it('debería arrojar error si la reserva o el usuario son nulos', () => {
        expect(() => new CambioEstadoReserva('CONFIRMADA', null, null)).toThrow('La reserva es obligatoria.');
    });
});
