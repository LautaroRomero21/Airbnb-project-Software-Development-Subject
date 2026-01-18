import mongoose from 'mongoose';
import { Pais } from '../../entities/Ubicacion/Pais.js';

const paisSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        unique: true,
        validate: {
            validator: (valor) => typeof valor === 'string',
            message: 'El nombre debe ser un string'
        }
    }
});

paisSchema.loadClass(Pais);

export const PaisModel = mongoose.model('Pais', paisSchema);