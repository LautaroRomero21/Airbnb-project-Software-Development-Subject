import { TipoUsuario } from '../../enums/TipoUsusario.js';

export class Usuario {
    constructor(nombre, email, rol) {
        if (!nombre) {
            throw new Error('El nombre es obligatorio y no puede estar vacío.');
        }

        const emailRegex = /^[\w.-]+@(gmail|hotmail|outlook|yahoo)\.com$/i;
        if (!email || !emailRegex.test(email)) {
            throw new Error('El email es inválido.');
        }

        if (!Object.values(TipoUsuario).includes(rol)) {
            throw new Error('Rol inválido.');
        }

        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
    }

    setNombre(nombre) {
        this.nombre = nombre;
    }

    setEmail(email) {
        this.email = email;
    }

    setRol(rol) {
        this.rol = rol;
    }

    tieneRol(rol) {
        return this.rol === rol;
    }
}
