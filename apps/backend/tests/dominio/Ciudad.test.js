import { Ciudad } from '../../models/entities/Ubicacion/Ciudad.js';
import { Pais } from '../../models/entities/Ubicacion/Pais.js';

describe('Ciudad entity', () => {
    it('debería lanzar un error si el nombre de la ciudad está vacío', () => {
        expect(() => new Ciudad('', new Pais('Argentina'))).toThrow('El nombre de la ciudad es obligatorio y no puede estar vacío.');
    });

    it('debería lanzar un error si el país está vacío', () => {
        expect(() => new Ciudad('Buenos Aires', '')).toThrow('El país de la ciudad es obligatorio.');
    });

    it('debería asignar correctamente una ciudad válida', () => {
        const pais = new Pais('Argentina');
        const ciudad = new Ciudad('Buenos Aires', pais);
        expect(ciudad.nombre).toBe('Buenos Aires');
        expect(ciudad.pais.nombre).toBe('Argentina');
    });
});
