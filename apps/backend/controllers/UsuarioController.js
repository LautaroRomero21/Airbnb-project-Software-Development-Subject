import { UsuarioService } from '../services/UsuarioService.js';

const usuarioService = new UsuarioService();

export class UsuarioController {
    constructor() {
        this.service = new UsuarioService();
    }

    async crearUsuario(req, res, next) {
        try {
            const nuevo = await this.service.crearUsuario(req.body);
            res.status(201).json(nuevo);
        } catch (err) {
            res.status(400).json({ mensaje: err.message });
        }
    }

    async obtenerUsuarios(req, res, next) {
        try {
            const usuarios = await this.service.obtenerUsuarios();
            res.json(usuarios);
        } catch (err) {
            res.status(400).json({ mensaje: err.message });
        }
    }

    async obtenerUsuarioPorId(req, res, next) {
        try {
            const usuario = await this.service.obtenerUsuarioPorId(req.params.id);
            res.json(usuario);
        } catch (err) {
            res.status(400).json({ mensaje: err.message });
        }
    }

    async actualizarUsuario(req, res, next) {
        try {
            const actualizado = await this.service.actualizarUsuario(req.params.id, req.body);
            res.json(actualizado);
        } catch (err) {
            res.status(400).json({ mensaje: err.message });
        }
    }

    async eliminarUsuario(req, res, next) {
        try {
            await this.service.eliminarUsuario(req.params.id);
            res.status(204).send();
        } catch (err) {
            res.status(400).json({ mensaje: err.message });
        }
    }
    async loginSimulado(req, res) {
        try {
            const { email, rol } = req.body;
            const usuario = await this.service.buscarPorEmailYRol(email, rol);
            if (!usuario) {
                return res.status(404).json({ mensaje: "Usuario no encontrado con ese email y rol" });
            }
            res.json({ mensaje: "Login exitoso", usuario });
        } catch (err) {
            res.status(500).json({ mensaje: err.message });
        }
    }

}
