import mongoose from 'mongoose';

const rangoFechasSchema = new mongoose.Schema({
    fechaInicio: {
        type: Date,
        required: [true, 'La fecha de inicio es obligatoria']
    },
    fechaFin: {
        type: Date,
        required: [true, 'La fecha de fin es obligatoria'],
        validate: {
            validator: function (fin) {
                return !this.fechaInicio || fin >= this.fechaInicio;
            },
            message: 'La fecha de fin no puede ser anterior a la de inicio'
        }
    }
}, { _id: false });

export default rangoFechasSchema;
