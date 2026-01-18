import { AlojamientoModel } from '../schemas/Alojamiento/AlojamientoSchema.js';
import '../schemas/Ubicacion/DireccionSchema.js';
import { DireccionModel } from '../schemas/Ubicacion/DireccionSchema.js';
import { CiudadModel } from '../schemas/Ubicacion/CiudadSchema.js';
import { PaisModel } from '../schemas/Ubicacion/PaisSchema.js';
import { ReservaModel } from '../schemas/Reserva/ReservaSchema.js';

export class AlojamientoRepository {
    constructor() {
        this.model = AlojamientoModel;
    }

    async buscarConFiltros(filtros, opcionesPaginacion) {
        const {
            ciudad,
            pais,
            minPrecio,
            maxPrecio,
            capacidad,
            caracteristicas,
            moneda,
            destacado,
            fechaInicio,
            fechaFin,
            latitud,
            longitud,
            radioKm
        } = filtros;
        const { page = 1, limit = 10 } = opcionesPaginacion;

        const query = {};

        // Filtros simples
        if (moneda) query.moneda = moneda;
        if (minPrecio || maxPrecio) query.precioPorNoche = {};
        if (minPrecio) query.precioPorNoche.$gte = minPrecio;
        if (maxPrecio) query.precioPorNoche.$lte = maxPrecio;
        if (capacidad) query.cantHuespedesMax = { $gte: capacidad };
        if (caracteristicas && caracteristicas.length > 0) {
            query.caracteristicas = { $all: caracteristicas };
        }
        if (typeof destacado === 'boolean') {
            query.destacado = destacado;
        }

        // Filtro por ciudad/pais → limita los IDs de dirección posibles
        let direccionesFiltradas = null;
        if (ciudad || pais) {
            let paises = [];
            if (pais) {
                const regexPais = new RegExp(pais, 'i');
                paises = await PaisModel.find({ nombre: regexPais });
            }

            let ciudades = [];
            if (ciudad && paises.length > 0) {
                const regexCiudad = new RegExp(ciudad, 'i');
                ciudades = await CiudadModel.find({
                    nombre: regexCiudad,
                    pais: { $in: paises.map(p => p._id) }
                });
            } else if (ciudad) {
                const regexCiudad = new RegExp(ciudad, 'i');
                ciudades = await CiudadModel.find({ nombre: regexCiudad });
            } else if (paises.length > 0) {
                ciudades = await CiudadModel.find({ pais: { $in: paises.map(p => p._id) } });
            }

            direccionesFiltradas = await DireccionModel.find({ ciudad: { $in: ciudades.map(c => c._id) } });

            if (direccionesFiltradas && direccionesFiltradas.length > 0) {
                query.direccion = { $in: direccionesFiltradas.map(d => d._id) };
            } else {
                return { total: 0, resultados: [] };
            }
        }

        // Filtro geoespacial (radio en km desde coordenadas)
        if (latitud && longitud && radioKm) {
            const radioEnMetros = parseFloat(radioKm) * 1000;
            const direccionesCercanas = await DireccionModel.find({
                ubicacion: {
                    $near: {
                        $geometry: {
                            type: "Point",
                            coordinates: [parseFloat(longitud), parseFloat(latitud)]
                        },
                        $maxDistance: radioEnMetros
                    }
                }
            });

            const idsCercanos = direccionesCercanas.map(d => d._id);

            if (idsCercanos.length === 0) {
                return { total: 0, resultados: [] };
            }

            // Interseccion con filtro de ciudad/pais si ya habia
            if (query.direccion && query.direccion.$in) {
                query.direccion.$in = query.direccion.$in.filter(id => idsCercanos.includes(id));
                if (query.direccion.$in.length === 0) {
                    return { total: 0, resultados: [] };
                }
            } else {
                query.direccion = { $in: idsCercanos };
            }
        }
        if (fechaInicio && fechaFin) {
            const alojamientosConConflicto = await ReservaModel.find({
                estado: { $ne: 'cancelada' },
                $or: [
                    {
                        "rangoFechas.fechaInicio": { $lt: fechaFin },
                        "rangoFechas.fechaFin": { $gt: fechaInicio }
                    }
                ]
            }).distinct('alojamiento'); // Obtenemos solo los IDs de alojamientos ocupados

            query._id = { $nin: alojamientosConConflicto };
        }

        // Consulta paginada final
        const total = await this.model.countDocuments(query);
        const resultados = await this.model.find(query)
            .skip((page - 1) * limit)
            .limit(limit)
            .populate({
                path: 'direccion',
                populate: {
                    path: 'ciudad',
                    populate: { path: 'pais', model: 'Pais' }
                }
            })
            .populate('anfitrion');

        return { total, resultados };
    }

    async buscarPorId(id) {
        return await this.model.findById(id)
            .populate('anfitrion')
            .populate('direccion')
    }
}
