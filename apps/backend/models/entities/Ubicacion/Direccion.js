export class Direccion {
    constructor(calle, altura, ciudad, lat = null, long = null) {
        this.setCalle(calle);
        this.setAltura(altura);
        this.setCiudad(ciudad);
        this.setLat(lat);
        this.setLong(long);
        this.setUbicacion();
    }

    setCalle(calle) {
        if (!calle || calle.trim() === '') {
            throw new Error('La calle es obligatoria y no puede estar vacía.');
        }
        this.calle = calle;
    }

    setAltura(altura) {
        if (!altura || isNaN(altura) || altura <= 0) {
            throw new Error('La altura es obligatoria y debe ser un número positivo.');
        }
        this.altura = altura;
    }

    setCiudad(ciudad) {
        if (!ciudad) {
            throw new Error('La ciudad es obligatoria.');
        }
        this.ciudad = ciudad;
    }

    setLat(lat) {
        if (lat !== null && (isNaN(lat) || lat < -90 || lat > 90)) {
            throw new Error('La latitud debe estar entre -90 y 90 grados.');
        }
        this.lat = lat;
    }

    setLong(long) {
        if (long !== null && (isNaN(long) || long < -180 || long > 180)) {
            throw new Error('La longitud debe estar entre -180 y 180 grados.');
        }
        this.long = long;
    }

    setUbicacion() {
        if (this.lat !== null && this.long !== null) {
            this.ubicacion = {
                type: 'Point',
                coordinates: [this.long, this.lat]
            };
        } else {
            this.ubicacion = {
                type: 'Point',
                coordinates: [0, 0]
            };
        }
    }
}
