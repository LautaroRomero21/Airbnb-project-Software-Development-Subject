import { Notificacion } from '../../models/entities/Notificacion/Notificacion.js';

describe('Notificacion', () => {
    it('debería crear una notificación válida', () => {
        const usuario = { id: 1, nombre: 'Usuario Test' };
        const mensaje = 'Reserva confirmada';
        const notificacion = new Notificacion(mensaje, usuario);

        expect(notificacion.mensaje).toBe(mensaje);
        expect(notificacion.usuario).toBe(usuario);
        expect(notificacion.leida).toBe(false);
    });

    it('debería arrojar error si el mensaje está vacío', () => {
        const usuario = { id: 1, nombre: 'Usuario Test' };
        expect(() => new Notificacion('', usuario)).toThrow('El mensaje de la notificación es obligatorio.');
    });

    it('debería arrojar error si el usuario es nulo', () => {
        const mensaje = 'Reserva confirmada';
        expect(() => new Notificacion(mensaje, null)).toThrow('El usuario es obligatorio.');
    });
});
