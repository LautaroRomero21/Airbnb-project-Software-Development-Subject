export class Notificacion {
    constructor(mensaje, usuario) {
        if (!mensaje || mensaje.trim() === '') {
            throw new Error('El mensaje de la notificación es obligatorio.');
        }
        if (!usuario) {
            throw new Error('El usuario es obligatorio.');
        }
        this.mensaje = mensaje;
        this.usuario = usuario;
        this.fechaAlta = new Date();
        this.leida = false;
        this.fechaLeida = null;
    }

    marcarComoLeida() {
        this.leida = true;
        this.fechaLeida = new Date();
    }
}
