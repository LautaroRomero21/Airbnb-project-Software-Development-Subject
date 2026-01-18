import mongoose from 'mongoose';

const fotoSchema = new mongoose.Schema({
    path: {
        type: String,
        required: [true, 'El path de la foto es obligatorio'],
        trim: true,
        validate: {
            validator: value => typeof value === 'string' && value.length > 0,
            message: 'El path debe ser una cadena de texto no vacía'
        }
    },
    descripcion: {
        type: String,
        trim: true,
        validate: {
            validator: value => value === undefined || typeof value === 'string',
            message: 'La descripción debe ser una cadena de texto o estar vacía'
        }
    }
}, { _id: false });

export default fotoSchema;
