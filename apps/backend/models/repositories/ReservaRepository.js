import { ReservaModel } from "../schemas/Reserva/ReservaSchema.js";

export class ReservaRepository {
    async create(reserva) {
        const nueva = new ReservaModel(reserva);
        return await nueva.save();
    }

    async findById(id) {
        return await ReservaModel.findById(id);
    }

    async findByIdWithPopulate(id) {
        return await ReservaModel.findById(id)
            .populate('huesped')
            .populate({
                path: 'alojamiento',
                populate: {
                    path: 'anfitrion'
                }
            });
    }

    async save(reserva) {
        return await reserva.save();
    }

    async findByUser(usuarioId) {
        return await ReservaModel.find({ huesped: usuarioId })
            .populate({
                path: 'alojamiento',
                populate: {
                    path: 'anfitrion'
                }
            })
            .sort({ 'rangoFechas.fechaInicio': -1 });
    }

    async findConflictingReservations(alojamientoId, inicio, fin, excluirId = null) {
        const query = {
            alojamiento: alojamientoId,
            estado: { $ne: "cancelada" },
            $or: [
                {
                    "rangoFechas.fechaInicio": { $lt: fin },
                    "rangoFechas.fechaFin": { $gt: inicio }
                }
            ]
        };

        if (excluirId) {
            query._id = { $ne: excluirId };
        }

        return await ReservaModel.find(query);
    }

    async findByHost(anfitrionId) {
        return await ReservaModel.find()
            .populate({
                path: 'alojamiento',
                match: { anfitrion: anfitrionId }
            })
            .populate('huesped')
            .sort({ 'rangoFechas.fechaInicio': -1 })
            .then(reservas => reservas.filter(r => r.alojamiento !== null));
    }

    async findWithCheckInOrOutOn(manana, diaSiguiente) {
        return await ReservaModel.find({
            estado: { $ne: 'cancelada' },
            $or: [
                { "rangoFechas.fechaInicio": { $gte: manana, $lt: diaSiguiente } },
                { "rangoFechas.fechaFin": { $gte: manana, $lt: diaSiguiente } }
            ]
        }).populate('huesped').populate('alojamiento');
    }

}