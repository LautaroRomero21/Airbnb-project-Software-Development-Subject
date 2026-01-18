import { AlojamientoService } from '../services/AlojamientoService.js';
import { NotFoundError } from '../utils/AppError.js';

export class AlojamientoController {
    constructor() {
        this.service = new AlojamientoService();
    }

    async buscarAlojamientos(req, res, next) {
        try {
            const resultado = await this.service.buscarAlojamientos(req.query);
            res.status(200).json(resultado);
        } catch (error) {
            res.status(400).json({ mensaje: error.message });
        }
    }

    async obtenerAlojamientoPorId(req, res, next) {
        try {
            const alojamiento = await this.service.obtenerAlojamientoPorId(req.params.id);
            res.status(200).json(alojamiento);
        } catch (error) {
            if (error instanceof NotFoundError) {
                res.status(404).json({ mensaje: error.message });
            } else {
                res.status(400).json({ mensaje: error.message });
            }
        }
    }
    async obtenerFechasOcupadas(req, res, next) {
        try {
            const fechas = await this.service.obtenerFechasOcupadas(req.params.id);
            res.status(200).json({ fechasOcupadas: fechas });
        } catch (error) {
            res.status(400).json({ mensaje: error.message });
        }
    }
}
