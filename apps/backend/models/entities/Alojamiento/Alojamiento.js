export class Alojamiento {
    constructor({
        anfitrion,
        nombre,
        descripcion,
        precioPorNoche,
        moneda,
        horarioCheckIn,
        horarioCheckOut,
        direccion,
        cantHuespedesMax,
        caracteristicas,
        fotos = [],
        destacado
    }) {
        if (!anfitrion) {
            throw new Error('El anfitrión es obligatorio.');
        }
        if (!nombre || nombre.trim() === '') {
            throw new Error('El nombre del alojamiento es obligatorio.');
        }
        if (!descripcion || descripcion.trim() === '') {
            throw new Error('La descripción del alojamiento es obligatoria.');
        }
        if (isNaN(precioPorNoche) || precioPorNoche <= 0) {
            throw new Error('El precio por noche debe ser un número positivo.');
        }
        if (!moneda || moneda.trim() === '') {
            throw new Error('La moneda es obligatoria.');
        }
        if (!horarioCheckIn || !horarioCheckOut) {
            throw new Error('Los horarios de check-in y check-out son obligatorios.');
        }
        if (isNaN(cantHuespedesMax) || cantHuespedesMax <= 0) {
            throw new Error('La cantidad máxima de huéspedes debe ser un número positivo.');
        }

        this.anfitrion = anfitrion;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precioPorNoche = precioPorNoche;
        this.moneda = moneda;
        this.horarioCheckIn = horarioCheckIn;
        this.horarioCheckOut = horarioCheckOut;
        this.direccion = direccion;
        this.cantHuespedesMax = cantHuespedesMax;
        this.caracteristicas = caracteristicas;
        this.fotos = fotos;
        this.destacado = destacado;
    }

    agregarFoto(foto) {
        this.fotos.push(foto);
    }

}
