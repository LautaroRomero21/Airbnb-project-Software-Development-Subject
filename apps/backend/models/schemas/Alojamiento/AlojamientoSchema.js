import mongoose from 'mongoose';
import { Alojamiento } from '../../entities/Alojamiento/Alojamiento.js';
import { Moneda } from '../../../enums/Moneda.js';
import { Caracteristica } from '../../../enums/Caracteristica.js';
import fotoSchema from './FotoSchema.js';

const alojamientoSchema = new mongoose.Schema({
    anfitrion: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: [true, 'El anfitrión es obligatorio']
    },
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio']
    },
    descripcion: {
        type: String,
        required: [true, 'La descripción es obligatoria']
    },
    precioPorNoche: {
        type: Number,
        required: [true, 'El precio por noche es obligatorio'],
        min: [0, 'El precio por noche debe ser un número no negativo']
    },
    moneda: {
        type: String,
        enum: Object.values(Moneda),
        default: Moneda.USD
    },
    horarioCheckIn: {
        type: String,
        required: [true, 'El horario de check‑in es obligatorio']
    },
    horarioCheckOut: {
        type: String,
        required: [true, 'El horario de check‑out es obligatorio']
    },
    direccion: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Direccion',
        required: [true, 'La dirección es obligatoria']
    },
    cantHuespedesMax: {
        type: Number,
        required: [true, 'La cantidad máxima de huéspedes es obligatoria'],
        min: [1, 'La cantidad máxima debe ser al menos 1']
    },
    caracteristicas: {
        type: [String],
        enum: Object.values(Caracteristica),
        required: [true, 'Las características son obligatorias']
    },
    fotos: {
        type: [fotoSchema],
        default: []
    },
    destacado: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

alojamientoSchema.loadClass(Alojamiento);

export const AlojamientoModel = mongoose.model('Alojamiento', alojamientoSchema);