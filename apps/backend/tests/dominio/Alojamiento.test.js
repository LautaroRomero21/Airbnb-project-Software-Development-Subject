import { Alojamiento } from '../../models/entities/Alojamiento/Alojamiento.js';

describe('Alojamiento', () => {
    it('debería crear un alojamiento válido', () => {
        const alojamiento = new Alojamiento({
            anfitrion: { id: 1, nombre: 'Anfitrión Test' },
            nombre: 'Alojamiento Test',
            descripcion: 'Descripción del alojamiento',
            precioPorNoche: 100,
            moneda: 'USD',
            horarioCheckIn: '14:00',
            horarioCheckOut: '11:00',
            direccion: 'Calle Ficticia 123',
            cantHuespedesMax: 4,
            caracteristicas: ['wifi', 'piscina'],
        });

        expect(alojamiento.nombre).toBe('Alojamiento Test');
        expect(alojamiento.precioPorNoche).toBe(100);
    });

    it('debería arrojar error si falta el anfitrión', () => {
        expect(() => new Alojamiento({ anfitrion: null, nombre: 'Alojamiento Test', descripcion: 'Desc', precioPorNoche: 100 })).toThrow('El anfitrión es obligatorio.');
    });

    it('debería arrojar error si el nombre o la descripción están vacíos', () => {
        expect(() => new Alojamiento({ anfitrion: {}, nombre: '', descripcion: '', precioPorNoche: 100 })).toThrow('El nombre del alojamiento es obligatorio.');
    });

    it('debería arrojar error si el precio por noche es negativo', () => {
        expect(() => new Alojamiento({ anfitrion: {}, nombre: 'Test', descripcion: 'Desc', precioPorNoche: -100 })).toThrow('El precio por noche debe ser un número positivo.');
    });
});
