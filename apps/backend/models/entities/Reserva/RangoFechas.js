export class RangoFechas {
    constructor(fechaInicio, fechaFin) {
        if (!fechaInicio || !fechaFin) {
            throw new Error('Las fechas de inicio y fin son obligatorias.');
        }
        this.fechaInicio = fechaInicio;
        this.fechaFin = fechaFin;
    }

    setFechaInicio(fechaInicio) {
        this.fechaInicio = fechaInicio;
    }

    setFechaFin(fechaFin) {
        this.fechaFin = fechaFin;
    }

    esValido() {
        return this.fechaInicio && this.fechaFin && this.fechaFin >= this.fechaInicio;
    }
}
