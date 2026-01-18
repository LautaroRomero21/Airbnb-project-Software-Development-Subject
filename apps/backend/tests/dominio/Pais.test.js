import { Pais } from '../../models/entities/Ubicacion/Pais.js';

describe('Pais entity', () => {
    it('debería lanzar un error si el nombre del país está vacío', () => {
        expect(() => new Pais('')).toThrow('El nombre del país es obligatorio y no puede estar vacío.');
    });

    it('debería asignar correctamente un país válido', () => {
        const pais = new Pais('Argentina');
        expect(pais.nombre).toBe('Argentina');
    });
});