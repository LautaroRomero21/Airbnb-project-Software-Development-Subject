import mongoose from 'mongoose';
import { Notificacion } from '../../entities/Notificacion/Notificacion.js';

const notificacionSchema = new mongoose.Schema({
    mensaje: {
        type: String,
        required: [true, 'El mensaje es obligatorio'],
    },
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: [true, 'El usuario es obligatorio']
    },
    fechaAlta: {
        type: Date,
        default: Date.now
    },
    leida: {
        type: Boolean,
        default: false
    },
    fechaLeida: {
        type: Date,
        default: null
    }
}, {
    timestamps: false
});

notificacionSchema.loadClass(Notificacion);

export const NotificacionModel = mongoose.model('Notificacion', notificacionSchema);