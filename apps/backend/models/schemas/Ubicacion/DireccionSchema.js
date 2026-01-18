import mongoose from 'mongoose';
import { Direccion } from '../../entities/Ubicacion/Direccion.js';

const direccionSchema = new mongoose.Schema({
    calle: {
        type: String,
        required: [true, 'La calle es obligatoria']
    },
    altura: {
        type: Number,
        required: [true, 'La altura es obligatoria'],
        validate: {
            validator: (valor) => typeof valor === 'number',
            message: 'La altura debe ser un número'
        }
    },
    ciudad: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Ciudad',
        required: [true, 'La ciudad es obligatoria']
    },
    lat: {
        type: Number,
        validate: {
            validator: (valor) => valor === null || typeof valor === 'number',
            message: 'La latitud debe ser un número o null'
        },
        default: null
    },
    long: {
        type: Number,
        validate: {
            validator: (valor) => valor === null || typeof valor === 'number',
            message: 'La longitud debe ser un número o null'
        },
        default: null
    },
    ubicacion: {
        type: {
            type: String,
            enum: ['Point'],
            required: true,
            default: 'Point'
        },
        coordinates: {
            type: [Number],
            required: true,
            default: [0, 0]
        }
    }
});

direccionSchema.loadClass(Direccion);

direccionSchema.index({ ubicacion: '2dsphere' });

export const DireccionModel = mongoose.model('Direccion', direccionSchema);
