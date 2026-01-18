import { NotificacionRepository } from '../models/repositories/NotificacionRepository.js';
import { NotFoundError, BadRequestError } from '../utils/AppError.js';

export class NotificacionService {
    constructor(repo = new NotificacionRepository()) {
        this.repo = repo;
    }

    async obtenerNoLeidas(usuarioId) {
        return await this.repo.obtenerPorUsuarioYEstado(usuarioId, false);
    }

    async obtenerLeidas(usuarioId) {
        return await this.repo.obtenerPorUsuarioYEstado(usuarioId, true);
    }

    async marcarComoLeida(id) {
        const notificacion = await this.repo.buscarPorId(id);
        if (!notificacion) throw new NotFoundError('Notificación no encontrada');
        if (notificacion.leida) throw new BadRequestError('La notificación ya fue marcada como leída');
        return await this.repo.marcarComoLeida(id);
    }
}
