import { Reserva } from "../models/entities/Reserva/Reserva.js";
import { RangoFechas } from "../models/entities/Reserva/RangoFechas.js";
import { ReservaRepository } from "../models/repositories/ReservaRepository.js";
import { AlojamientoRepository } from "../models/repositories/AlojamientoRepository.js";
import { NotFoundError, ValidationError, ConflictError } from "../utils/AppError.js";
import { CambioEstadoReservaModel } from "../models/schemas/Reserva/CambioEstadoReservaSchema.js";
import { NotificacionModel } from "../models/schemas/Notificacion/NotificacionSchema.js";
import FactoryNotificacion from "../models/entities/Notificacion/FactoryNotificacion.js";

export class ReservaService {
    constructor(repo = new ReservaRepository(), alojamientoRepo = new AlojamientoRepository()) {
        this.repo = repo;
        this.alojamientoRepo = alojamientoRepo;
    }

    async crearReserva({ huespedId, alojamientoId, fechaInicio, fechaFin, cantHuespedes }) {
        const inicio = new Date(fechaInicio + 'T12:00:00');
        const fin = new Date(fechaFin + 'T12:00:00');

        console.log('payload recibido en backend:', {
            huespedId,
            alojamientoId,
            fechaInicio,
            fechaFin,
            cantHuespedes,
            inicio,
            fin
        });

        if (isNaN(inicio) || isNaN(fin) || inicio >= fin) {
            throw new ValidationError("Fechas inválidas");
        }

        const alojamiento = await this.alojamientoRepo.buscarPorId(alojamientoId);
        if (!alojamiento) throw new NotFoundError("Alojamiento no encontrado");

        if (String(huespedId) === String(alojamiento.anfitrion._id)) {
            throw new ConflictError("No podés reservar tu propio alojamiento");
        }

        const conflictos = await this.repo.findConflictingReservations(alojamientoId, inicio, fin);
        if (conflictos.length > 0) {
            throw new ConflictError("El alojamiento no está disponible en esas fechas");
        }

        if (cantHuespedes > alojamiento.cantHuespedesMax) {
            throw new ConflictError(`El número máximo de huéspedes es ${alojamiento.cantHuespedesMax}`);
        }

        const dias = Math.ceil((fin - inicio) / (1000 * 60 * 60 * 24));
        const precioPorNoche = alojamiento.precioPorNoche || 0;

        const reserva = new Reserva(
            huespedId,
            cantHuespedes,
            alojamientoId,
            new RangoFechas(inicio, fin),
            precioPorNoche
        );

        console.log('reserva a guardar:', reserva);

        const guardada = await this.repo.create(reserva);

        if (!Array.isArray(alojamiento.reservas)) {
            alojamiento.reservas = [];
        }

        await alojamiento.save();

        const reservaConPoblacion = await this.repo.findByIdWithPopulate(guardada._id);
        const notificacion = new FactoryNotificacion().crearNotificacionReservaRealizada(reservaConPoblacion);
        await NotificacionModel.create(notificacion);

        return guardada;
    }

    async aceptarReserva(reservaId) {
        const reserva = await this.repo.findByIdWithPopulate(reservaId);
        if (!reserva) throw new NotFoundError("Reserva no encontrada");

        reserva.cambiarEstado("confirmada");
        await this.repo.save(reserva);

        await CambioEstadoReservaModel.create({
            reserva: reserva._id,
            estado: reserva.estado,
            motivo: "Aceptada por el anfitrión",
            usuario: reserva.huesped._id
        });

        const notificacion = new FactoryNotificacion().crearNotificacionReservaConfirmada({
            huespedReservador: reserva.huesped,
            rangoFechas: reserva.rangoFechas,
            alojamiento: reserva.alojamiento
        });
        await NotificacionModel.create(notificacion);

        return reserva;
    }

    async cancelarReserva(reservaId, motivo = "Sin especificar") {
        const reserva = await this.repo.findByIdWithPopulate(reservaId);
        if (!reserva) throw new NotFoundError("Reserva no encontrada");

        if (reserva.rangoFechas.fechaInicio <= new Date()) {
            throw new ConflictError("No se puede cancelar una reserva ya iniciada o pasada");
        }

        reserva.cambiarEstado("cancelada");
        await this.repo.save(reserva);

        await CambioEstadoReservaModel.create({
            reserva: reserva._id,
            estado: reserva.estado,
            motivo,
            usuario: reserva.huesped._id
        });

        const notificacion = new FactoryNotificacion().crearNotificacionReservaCancelada({
            huespedReservador: reserva.huesped,
            alojamiento: reserva.alojamiento
        }, motivo);
        await NotificacionModel.create(notificacion);

        return reserva;
    }

    async historialReservas(usuarioId) {
        return await this.repo.findByUser(usuarioId);
    }

    async modificarReserva(reservaId, { fechaInicio, fechaFin, cantHuespedes }) {
        const inicio = new Date(fechaInicio + 'T12:00:00');
        const fin = new Date(fechaFin + 'T12:00:00');

        if (isNaN(inicio) || isNaN(fin) || inicio >= fin) {
            throw new ValidationError("Fechas inválidas");
        }

        const reserva = await this.repo.findById(reservaId);
        if (!reserva) throw new NotFoundError("Reserva no encontrada");

        if (reserva.estado === "cancelada") {
            throw new ConflictError("No se puede modificar una reserva cancelada");
        }

        const conflictos = await this.repo.findConflictingReservations(
            reserva.alojamiento,
            inicio,
            fin,
            reserva._id
        );

        if (conflictos.length > 0) {
            throw new ConflictError("El alojamiento no está disponible en esas fechas");
        }

        const alojamiento = await this.alojamientoRepo.buscarPorId(reserva.alojamiento);
        if (!alojamiento) throw new NotFoundError("Alojamiento no encontrado");

        if (cantHuespedes > alojamiento.cantHuespedesMax) {
            throw new ConflictError(`El número máximo de huéspedes es ${alojamiento.maxHuespedes}`);
        }

        reserva.rangoFechas = new RangoFechas(inicio, fin);
        reserva.cantHuespedes = cantHuespedes;
        const dias = Math.ceil((fin - inicio) / (1000 * 60 * 60 * 24));
        reserva.precioTotal = dias * reserva.precioPorNoche;

        await this.repo.save(reserva);
        return reserva;
    }

    async obtenerReservasDeAnfitrion(anfitrionId) {
        return await this.repo.findByHost(anfitrionId);
    }


    async generarNotificacionesDeRecordatorio(fechaActual = new Date()) {
        const manana = new Date(fechaActual);
        manana.setDate(manana.getDate() + 1);
        manana.setHours(0, 0, 0, 0);

        const diaSiguiente = new Date(manana);
        diaSiguiente.setDate(diaSiguiente.getDate() + 1);

        const reservas = await this.repo.findWithCheckInOrOutOn(manana, diaSiguiente);

        const notificaciones = [];

        for (const reserva of reservas) {
            const { rangoFechas, huesped, alojamiento } = reserva;

            if (new Date(rangoFechas.fechaInicio).toDateString() === manana.toDateString()) {
                notificaciones.push(new FactoryNotificacion().crearRecordatorioCheckIn(huesped, alojamiento, rangoFechas.fechaInicio));
            }

            if (new Date(rangoFechas.fechaFin).toDateString() === manana.toDateString()) {
                notificaciones.push(new FactoryNotificacion().crearRecordatorioCheckOut(huesped, alojamiento, rangoFechas.fechaFin));
            }
        }

        await NotificacionModel.insertMany(notificaciones);

        return notificaciones.length;
    }

}
