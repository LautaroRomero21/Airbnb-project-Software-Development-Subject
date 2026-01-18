import mongoose from 'mongoose';
import { EstadoReserva } from '../../../enums/EstadoReserva.js';
import { CambioEstadoReserva } from '../../entities/Reserva/CambioEstadoReserva.js';

const cambioEstadoReservaSchema = new mongoose.Schema({
    fecha: {
        type: Date,
        required: [true, 'La fecha es obligatoria'],
        default: Date.now
    },
    estado: {
        type: String,
        required: [true, 'El estado es obligatorio'],
        enum: {
            values: Object.values(EstadoReserva),
            message: 'Estado inválido'
        }
    },
    reserva: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Reserva',
        required: [true, 'La reserva es obligatoria']
    },
    motivo: {
        type: String,
        default: null
    },
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: [true, 'El usuario es obligatorio']
    }
}, {
    timestamps: false
});

cambioEstadoReservaSchema.loadClass(CambioEstadoReserva);

export const CambioEstadoReservaModel = mongoose.model('CambioEstadoReserva', cambioEstadoReservaSchema);