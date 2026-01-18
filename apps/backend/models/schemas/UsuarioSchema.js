import mongoose from 'mongoose';
import { Usuario } from '../entities/Usuario.js';
import { TipoUsuario } from '../../enums/TipoUsusario.js';

const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio']
    },
    email: {
        type: String,
        required: [true, 'El email es obligatorio'],
        unique: true,
        match: [/^[\w.-]+@(gmail|hotmail|outlook|yahoo)\.com$/i, 'Email inválido']
    },
    rol: {
        type: String,
        enum: Object.values(TipoUsuario),
        required: [true, 'El rol es obligatorio']
    }
}, {
    timestamps: true
});

usuarioSchema.loadClass(Usuario);

export const UsuarioModel = mongoose.model('Usuario', usuarioSchema);
