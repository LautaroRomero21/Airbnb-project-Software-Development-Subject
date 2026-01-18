import { UsuarioModel } from '../schemas/UsuarioSchema.js';

export class UsuarioRepository {
    constructor() {
        this.model = UsuarioModel;
    }

    async create(usuario) {
        return await new this.model(usuario).save();
    }

    async findAll() {
        return await this.model.find();
    }

    async findById(id) {
        return await this.model.findById(id);
    }

    async findByEmail(email) {
        return await this.model.findOne({ email });
    }

    async updateById(id, nuevosDatos) {
        return await this.model.findByIdAndUpdate(id, nuevosDatos, { new: true });
    }

    async deleteById(id) {
        const result = await this.model.findByIdAndDelete(id);
        return result !== null;
    }

    async findByEmailYRol(email, rol) {
        return await this.model.findOne({ email, rol });
    }

}
