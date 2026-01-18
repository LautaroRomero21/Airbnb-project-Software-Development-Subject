import { Foto } from '../../models/entities/Alojamiento/Foto.js';

describe('Foto', () => {
    it('debería crear una foto válida', () => {
        const foto = new Foto({ path: '/images/foto.jpg', descripcion: 'Vista del alojamiento' });

        expect(foto.path).toBe('/images/foto.jpg');
        expect(foto.descripcion).toBe('Vista del alojamiento');
    });

    it('debería arrojar error si el path está vacío', () => {
        expect(() => new Foto({ path: '', descripcion: 'Vista del alojamiento' })).toThrow('El path de la foto es obligatorio.');
    });

    it('debería arrojar error si la descripción es vacía', () => {
        const foto = new Foto({ path: '/images/foto.jpg', descripcion: '' });

        expect(foto.descripcion).toBe('');
    });
});
