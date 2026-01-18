import mongoose from 'mongoose';
import { EstadoReserva } from '../../../enums/EstadoReserva.js';
import rangoFechasSchema from './RangoFechasSchema.js';
import { Reserva } from '../../entities/Reserva/Reserva.js';

const reservaSchema = new mongoose.Schema({
    huesped: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: [true, 'El huésped reservador es obligatorio']
    },
    cantHuespedes: {
        type: Number,
        required: [true, 'La cantidad de huéspedes es obligatoria'],
        min: [1, 'Debe haber al menos un huésped']
    },
    alojamiento: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Alojamiento',
        required: [true, 'El alojamiento es obligatorio']
    },
    rangoFechas: {
        type: rangoFechasSchema,
        required: [true, 'El rango de fechas es obligatorio']
    },
    estado: {
        type: String,
        enum: Object.values(EstadoReserva),
        default: EstadoReserva.PENDIENTE
    },
    precioPorNoche: {
        type: Number,
        required: [true, 'El precio por noche es obligatorio'],
        min: [0, 'El precio por noche no puede ser negativo']
    }
}, {
    timestamps: { createdAt: 'fechaAlta', updatedAt: 'updatedAt' }
});

reservaSchema.loadClass(Reserva);

export const ReservaModel = mongoose.model('Reserva', reservaSchema);