import { NotificacionService } from '../services/NotificacionService.js';

export class NotificacionController {
    constructor() {
        this.service = new NotificacionService();
    }

    async obtenerNoLeidas(req, res, next) {
        try {
            const usuarioId = req.params.usuarioId;
            const notificaciones = await this.service.obtenerNoLeidas(usuarioId);
            res.json(notificaciones);
        } catch (error) {
            res.status(400).json({ mensaje: error.message });
        }
    }

    async obtenerLeidas(req, res, next) {
        try {
            const usuarioId = req.params.usuarioId;
            const notificaciones = await this.service.obtenerLeidas(usuarioId);
            res.json(notificaciones);
        } catch (error) {
            res.status(400).json({ mensaje: error.message });
        }
    }

    async marcarComoLeida(req, res, next) {
        try {
            const id = req.params.id;
            const notificacion = await this.service.marcarComoLeida(id);
            res.json(notificacion);
        } catch (error) {
            res.status(400).json({ mensaje: error.message });
        }
    }

}
