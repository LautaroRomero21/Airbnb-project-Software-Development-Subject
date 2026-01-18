export class CambioEstadoReserva {
    constructor(estado, reserva, usuario, motivo = null, fecha = new Date()) {
        if (!estado) {
            throw new Error('El estado es obligatorio.');
        }
        if (!reserva) {
            throw new Error('La reserva es obligatoria.');
        }
        if (!usuario) {
            throw new Error('El usuario es obligatorio.');
        }

        this.fecha = fecha;
        this.estado = estado;
        this.reserva = reserva;
        this.usuario = usuario;
        this.motivo = motivo;
    }

    setEstado(estado) {
        if (!estado) {
            throw new Error('El estado no puede ser vacío.');
        }
        this.estado = estado;
    }

    setMotivo(motivo) {
        this.motivo = motivo;
    }
}
