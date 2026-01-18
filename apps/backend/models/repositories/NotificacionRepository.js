
import { NotificacionModel } from '../schemas/Notificacion/NotificacionSchema.js';

export class NotificacionRepository {
    constructor() {
        this.model = NotificacionModel;
    }

    async obtenerPorUsuarioYEstado(usuarioId, leida) {
        return await this.model.find({ usuario: usuarioId, leida });
    }

    async marcarComoLeida(id) {
        return await this.model.findByIdAndUpdate(id, { leida: true }, { new: true });
    }

    async buscarPorId(id) {
        return await this.model.findById(id);
    }

    async crear(notificacion) {
        return await this.model.create(notificacion);
    }

}
