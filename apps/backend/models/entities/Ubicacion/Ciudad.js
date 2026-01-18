export class Ciudad {
    constructor(nombre, pais) {
        this.setNombre(nombre);
        this.setPais(pais);
    }

    setNombre(nombre) {
        if (!nombre || nombre.trim() === '') {
            throw new Error('El nombre de la ciudad es obligatorio y no puede estar vacío.');
        }
        this.nombre = nombre;
    }

    setPais(pais) {
        if (!pais) {
            throw new Error('El país de la ciudad es obligatorio.');
        }
        this.pais = pais;
    }
}
