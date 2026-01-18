export class Pais {
    constructor(nombre) {
        this.setNombre(nombre);
    }

    setNombre(nombre) {
        if (!nombre || nombre.trim() === '') {
            throw new Error('El nombre del país es obligatorio y no puede estar vacío.');
        }
        this.nombre = nombre;
    }
}
