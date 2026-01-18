import { AlojamientoRepository } from '../models/repositories/AlojamientoRepository.js';
import { BadRequestError, NotFoundError } from '../utils/AppError.js';
import { ReservaRepository } from "../models/repositories/ReservaRepository.js";


export class AlojamientoService {
    constructor(repo = new AlojamientoRepository(), reservaRepo = new ReservaRepository()) {
        this.repo = repo;
        this.reservaRepo = reservaRepo;
    }
    async buscarAlojamientos(queryParams) {
        const {
            ciudad,
            pais,
            minPrecio,
            maxPrecio,
            capacidad,
            caracteristicas,
            moneda,
            destacado,
            fechaInicio,
            fechaFin,
            latitud,
            longitud,
            radioKm,
            page = 1,
            limit = 10
        } = queryParams;

        const filtros = {
            ciudad,
            pais,
            minPrecio: minPrecio ? parseFloat(minPrecio) : undefined,
            maxPrecio: maxPrecio ? parseFloat(maxPrecio) : undefined,
            capacidad: capacidad ? parseInt(capacidad) : undefined,
            caracteristicas: caracteristicas ? caracteristicas.split(',') : [],
            moneda,
            destacado: destacado === 'true' ? true : destacado === 'false' ? false : undefined,
            latitud: latitud ? parseFloat(latitud) : undefined,
            longitud: longitud ? parseFloat(longitud) : undefined,
            radioKm: radioKm ? parseFloat(radioKm) : undefined,
            fechaInicio: fechaInicio ? new Date(fechaInicio) : undefined,
            fechaFin: fechaFin ? new Date(fechaFin) : undefined,
        };

        if (isNaN(page) || isNaN(limit)) {
            throw new BadRequestError('Los parámetros de paginación deben ser numéricos');
        }

        const { total, resultados } = await this.repo.buscarConFiltros(filtros, { page, limit });

        return {
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            resultados
        };
    }

    async obtenerAlojamientoPorId(id) {
        const alojamiento = await this.repo.buscarPorId(id);
        if (!alojamiento) throw new NotFoundError('Alojamiento no encontrado');
        return alojamiento;
    }

    async obtenerFechasOcupadas(idAlojamiento) {
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);

        const reservas = await this.reservaRepo.findConflictingReservations(
            idAlojamiento,
            hoy,
            new Date('2100-01-01')
        );

        const fechas = new Set();

        reservas.forEach(reserva => {
            const inicio = new Date(reserva.rangoFechas.fechaInicio);
            const fin = new Date(reserva.rangoFechas.fechaFin);

            for (let d = new Date(inicio); d < fin; d.setDate(d.getDate() + 1)) {
                const copia = new Date(d);
                copia.setHours(0, 0, 0, 0);
                if (copia >= hoy) {
                    fechas.add(copia.toISOString().split('T')[0]);
                }
            }
        });

        return Array.from(fechas).sort();
    }





}
