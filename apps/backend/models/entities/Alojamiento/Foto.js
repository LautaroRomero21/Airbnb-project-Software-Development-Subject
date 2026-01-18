export class Foto {
    constructor({
        path,
        descripcion,
    }) {
        if (!path || path.trim() === '') {
            throw new Error('El path de la foto es obligatorio.');
        }
        this.path = path;

        if (descripcion && descripcion.trim() === '') {
            throw new Error('La descripción de la foto no puede estar vacía.');
        }
        this.descripcion = descripcion;
    }
}
