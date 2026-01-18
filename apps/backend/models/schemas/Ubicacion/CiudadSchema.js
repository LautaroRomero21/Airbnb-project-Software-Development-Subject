import mongoose from 'mongoose';
import { Ciudad } from '../../entities/Ubicacion/Ciudad.js';

const ciudadSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        validate: {
            validator: (valor) => typeof valor === 'string',
            message: 'El nombre debe ser un string'
        }
    },
    pais: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Pais',
        required: [true, 'El país es obligatorio']
    }
});

ciudadSchema.loadClass(Ciudad);

export const CiudadModel = mongoose.model('Ciudad', ciudadSchema);