import { ReservaService } from '../services/ReservaService.js';

export class ReservaController {
    constructor() {
        this.service = new ReservaService();
    }

    async crearReserva(req, res, next) {
        try {
            const reserva = await this.service.crearReserva(req.body);
            res.status(201).json(reserva);
        } catch (err) {
            res.status(400).json({ mensaje: err.message });
        }
    }

    async cancelarReserva(req, res, next) {
        try {
            const { id } = req.params;
            const { motivo } = req.body;
            const reserva = await this.service.cancelarReserva(id, motivo);
            res.status(200).json(reserva);
        } catch (err) {
            res.status(400).json({ mensaje: err.message });
        }
    }

    async aceptarReserva(req, res, next) {
        try {
            const reserva = await this.service.aceptarReserva(req.params.id);
            res.status(200).json(reserva);
        } catch (err) {
            res.status(400).json({ mensaje: err.message });
        }
    }

    async historialReservas(req, res, next) {
        try {
            const historial = await this.service.historialReservas(req.params.usuarioId);
            res.status(200).json(historial);
        } catch (err) {
            res.status(400).json({ mensaje: err.message });
        }
    }

    async modificarReserva(req, res, next) {
        try {
            const reserva = await this.service.modificarReserva(req.params.id, req.body);
            res.status(200).json(reserva);
        } catch (err) {
            res.status(400).json({ mensaje: err.message });
        }
    }

    async reservasDeAnfitrion(req, res, next) {
        try {
            const { anfitrionId } = req.params;
            const reservas = await this.service.obtenerReservasDeAnfitrion(anfitrionId);
            res.status(200).json(reservas);
        } catch (err) {
            res.status(400).json({ mensaje: err.message });
        }
    }

}
