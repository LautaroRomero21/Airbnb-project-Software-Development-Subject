import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../../app.js';

import { AlojamientoModel } from '../../models/schemas/Alojamiento/AlojamientoSchema.js';
import { UsuarioModel } from '../../models/schemas/usuarioSchema.js';
import { DireccionModel } from '../../models/schemas/Ubicacion/DireccionSchema.js';
import { CiudadModel } from '../../models/schemas/Ubicacion/CiudadSchema.js';
import { PaisModel } from '../../models/schemas/Ubicacion/PaisSchema.js';

let mongoServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();

    await mongoose.connect(uri);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

describe('GET /alojamientos/:id', () => {
    let alojamiento;

    beforeEach(async () => {
        await mongoose.connection.db.dropDatabase();

        const pais = await PaisModel.create({ nombre: 'Argentina', codigo: 'AR' });
        const ciudad = await CiudadModel.create({ nombre: 'Buenos Aires', pais: pais._id });
        const direccion = await DireccionModel.create({
            calle: 'Av. Siempre Viva',
            altura: 123,
            ciudad: ciudad._id,
            ubicacion: {
                type: 'Point',
                coordinates: [-58.3816, -34.6037],
            },
        });


        const anfitrion = await UsuarioModel.create({
            nombre: 'Juan',
            email: 'juan@gmail.com',
            contrasena: '1234',
            rol: 'anfitrion',
        });

        alojamiento = await AlojamientoModel.create({
            nombre: 'Depto en CABA',
            descripcion: 'Muy lindo depto',
            direccion: direccion._id,
            anfitrion: anfitrion._id,
            cantHuespedesMax: 4,
            horarioCheckIn: "13:00",
            horarioCheckOut: "11:00",
            precioPorNoche: 100,
            moneda: 'PESO_ARG',
            caracteristicas: ['WIFI'],
        });
    });

    it('debe retornar un alojamiento existente con status 200', async () => {
        const res = await request(app).get(`/alojamientos/${alojamiento._id}`);

        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('_id', alojamiento._id.toString());
        expect(res.body).toHaveProperty('nombre', 'Depto en CABA');
    });

    it('debe retornar 404 si el alojamiento no existe', async () => {
        const fakeId = new mongoose.Types.ObjectId();
        const res = await request(app).get(`/alojamientos/${fakeId}`);

        expect(res.statusCode).toBe(404);
        expect(res.body).toHaveProperty('mensaje', 'Alojamiento no encontrado');
    });
});
