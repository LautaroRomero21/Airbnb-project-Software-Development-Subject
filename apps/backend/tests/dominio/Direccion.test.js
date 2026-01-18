import { Direccion } from '../../models/entities/Ubicacion/Direccion.js';
import { Ciudad } from '../../models/entities/Ubicacion/Ciudad.js';
import { Pais } from '../../models/entities/Ubicacion/Pais.js';

describe('Direccion entity', () => {
    it('debería lanzar un error si la calle está vacía', () => {
        expect(() => new Direccion('', 100, new Ciudad('Buenos Aires', new Pais('Argentina')))).toThrow('La calle es obligatoria y no puede estar vacía.');
    });

    it('debería lanzar un error si la altura no es un número positivo', () => {
        expect(() => new Direccion('Av. Libertador', -10, new Ciudad('Buenos Aires', new Pais('Argentina')))).toThrow('La altura es obligatoria y debe ser un número positivo.');
    });

    it('debería lanzar un error si la latitud está fuera de rango', () => {
        expect(() => new Direccion('Av. Libertador', 1000, new Ciudad('Buenos Aires', new Pais('Argentina')), 100)).toThrow('La latitud debe estar entre -90 y 90 grados.');
    });

    it('debería asignar correctamente una dirección válida', () => {
        const ciudad = new Ciudad('Buenos Aires', new Pais('Argentina'));
        const direccion = new Direccion('Av. Libertador', 1000, ciudad, -34.6037, -58.3816);
        expect(direccion.calle).toBe('Av. Libertador');
        expect(direccion.altura).toBe(1000);
        expect(direccion.ciudad.nombre).toBe('Buenos Aires');
        expect(direccion.lat).toBe(-34.6037);
        expect(direccion.long).toBe(-58.3816);
    });
});
