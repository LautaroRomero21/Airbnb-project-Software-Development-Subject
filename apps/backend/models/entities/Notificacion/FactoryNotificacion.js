import { Notificacion } from './Notificacion.js';

class FactoryNotificacion {
    static crearSegunReserva(reserva) {
        const mensaje = `Reserva actualizada para ${reserva.alojamiento.nombre}`;
        return new Notificacion(mensaje, reserva.huesped, new Date());
    }

    crearNotificacionReservaRealizada(reserva) {
        const { huesped, rangoFechas, alojamiento } = reserva;
        const mensaje = `Has recibido una nueva reserva en tu alojamiento "${alojamiento.nombre}" del ${this.formatearFecha(rangoFechas.fechaInicio)} al ${this.formatearFecha(rangoFechas.fechaFin)} por parte del huésped ${huesped.nombre}.`;

        return new Notificacion(mensaje, alojamiento.anfitrion._id);
    }


    crearNotificacionReservaConfirmada(reserva) {
        const { huespedReservador, rangoFechas, alojamiento } = reserva;
        const mensaje = `Tu reserva del ${this.formatearFecha(rangoFechas.fechaInicio)} al ${this.formatearFecha(rangoFechas.fechaFin)} para el alojamiento ${alojamiento.nombre} ha sido confirmada por el anfitrión.`;
        return new Notificacion(mensaje, huespedReservador._id);
    }

    crearNotificacionReservaCancelada(reserva, motivo) {
        const { huespedReservador, alojamiento } = reserva;
        const mensaje = `El usuario ${huespedReservador.nombre} ha cancelado su reserva para el alojamiento ${alojamiento.nombre}.${motivo ? " Motivo: " + motivo : ""}`;
        return new Notificacion(mensaje, alojamiento.anfitrion._id);
    }


    crearRecordatorioCheckIn(huesped, alojamiento, fecha) {
        const mensaje = `Recordatorio: Tu check-in para el alojamiento ${alojamiento.nombre} es el ${this.formatearFecha(fecha)}. ¡No lo olvides!`;
        return new Notificacion(mensaje, huesped._id);
    }

    crearRecordatorioCheckOut(huesped, alojamiento, fecha) {
        const mensaje = `Recordatorio: Tu check-out para el alojamiento ${alojamiento.nombre} es el ${this.formatearFecha(fecha)}. ¡Gracias por tu estadía!`;
        return new Notificacion(mensaje, huesped._id);
    }


    formatearFecha(fecha) {
        return new Date(fecha).toLocaleDateString('es-AR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    }


}

export default FactoryNotificacion;
