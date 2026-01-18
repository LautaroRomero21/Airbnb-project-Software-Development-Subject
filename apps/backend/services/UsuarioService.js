import { Usuario } from "../models/entities/Usuario.js";
import { UsuarioRepository } from "../models/repositories/UsuarioRepository.js";
import { ValidationError, NotFoundError, ConflictError } from "../utils/AppError.js";
export class UsuarioService {
    constructor(repo = new UsuarioRepository()) {
        this.repo = repo;
    }

    async crearUsuario(datos) {
        const { nombre, email, rol } = datos;

        if (!nombre || !email || !rol) {
            throw new ValidationError("Faltan campos obligatorios");
        }

        const existente = await this.repo.findByEmail(email);
        if (existente) {
            throw new ConflictError("Ya existe un usuario con ese email");
        }

        const nuevo = new Usuario(nombre, email, rol);
        const guardado = await this.repo.create(nuevo);
        return this.toDTO(guardado);
    }

    async obtenerUsuarios() {
        const usuarios = await this.repo.findAll();
        return usuarios.map(u => this.toDTO(u));
    }

    async obtenerUsuarioPorId(id) {
        const usuario = await this.repo.findById(id);
        if (!usuario) {
            throw new NotFoundError("Usuario no encontrado");
        }
        return this.toDTO(usuario);
    }

    async actualizarUsuario(id, nuevosDatos) {
        const actualizado = await this.repo.updateById(id, nuevosDatos);
        if (!actualizado) {
            throw new NotFoundError("Usuario no encontrado");
        }
        return this.toDTO(actualizado);
    }

    async eliminarUsuario(id) {
        const eliminado = await this.repo.deleteById(id);
        if (!eliminado) {
            throw new NotFoundError("Usuario no encontrado");
        }
        return eliminado;
    }

    async buscarPorEmailYRol(email, rol) {
        const usuario = await this.repo.findByEmailYRol(email, rol);
        return usuario ? this.toDTO(usuario) : null;
    }



    toDTO(usuario) {
        return {
            id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email,
            rol: usuario.rol
        };
    }
}
