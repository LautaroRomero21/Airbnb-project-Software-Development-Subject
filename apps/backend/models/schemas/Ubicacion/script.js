import mongoose from 'mongoose';
import { DireccionModel } from './DireccionSchema.js';

await mongoose.connect(process.env.MONGODB_URI);
const direcciones = await DireccionModel.find();

for (const dir of direcciones) {
    if (dir.lat !== null && dir.long !== null) {
        dir.ubicacion = {
            type: 'Point',
            coordinates: [dir.long, dir.lat]
        };
        await dir.save();
        console.log(`Actualizada dirección ${dir._id}`);
    } else {
        console.warn(`Saltada dirección ${dir._id} (lat/long nulos)`);
    }
}

mongoose.connection.close();
