import { UsuarioService } from '../../services/UsuarioService.js';
import { ValidationError, ConflictError, NotFoundError } from '../../utils/AppError.js';
import { TipoUsuario } from '../../enums/TipoUsusario.js';

describe('UsuarioService', () => {
    let service;
    let mockRepo;

    beforeEach(() => {
        mockRepo = {
            create: jest.fn(),
            findAll: jest.fn(),
            findById: jest.fn(),
            findByEmail: jest.fn(),
            updateById: jest.fn(),
            deleteById: jest.fn(),
        };

        service = new UsuarioService(mockRepo);
    });

    describe('crearUsuario', () => {
        it('debe crear un usuario si los datos son válidos y no hay conflicto', async () => {
            const datos = { nombre: 'Juan', email: 'juan@gmail.com', rol: TipoUsuario.HUESPED };

            mockRepo.findByEmail.mockResolvedValue(null);
            mockRepo.create.mockImplementation(async (u) => ({ id: 'abc123', ...u }));

            const result = await service.crearUsuario(datos);

            expect(mockRepo.findByEmail).toHaveBeenCalledWith('juan@gmail.com');
            expect(result).toEqual({
                id: 'abc123',
                nombre: 'Juan',
                email: 'juan@gmail.com',
                rol: TipoUsuario.HUESPED
            });
        });

        it('lanza error si faltan campos', async () => {
            await expect(service.crearUsuario({})).rejects.toThrow(ValidationError);
        });

        it('lanza error si el email ya existe', async () => {
            const datos = { nombre: 'Juan', email: 'juan@gmail.com', rol: TipoUsuario.HUESPED };

            mockRepo.findByEmail.mockResolvedValue({ id: 'existente' });

            await expect(service.crearUsuario(datos)).rejects.toThrow(ConflictError);
        });
    });

    describe('obtenerUsuarios', () => {
        it('devuelve la lista de usuarios en formato DTO', async () => {
            mockRepo.findAll.mockResolvedValue([
                { id: '1', nombre: 'A', email: 'a@gmail.com', rol: TipoUsuario.HUESPED },
                { id: '2', nombre: 'B', email: 'b@gmail.com', rol: TipoUsuario.ANFITRION }
            ]);

            const result = await service.obtenerUsuarios();

            expect(result).toHaveLength(2);
            expect(result[0]).toEqual({
                id: '1', nombre: 'A', email: 'a@gmail.com', rol: TipoUsuario.HUESPED
            });
        });
    });

    describe('obtenerUsuarioPorId', () => {
        it('devuelve el usuario si existe', async () => {
            const user = { id: '1', nombre: 'A', email: 'a@gmail.com', rol: TipoUsuario.HUESPED };
            mockRepo.findById.mockResolvedValue(user);

            const result = await service.obtenerUsuarioPorId('1');

            expect(result).toEqual({
                id: '1', nombre: 'A', email: 'a@gmail.com', rol: TipoUsuario.HUESPED
            });
        });

        it('lanza error si no existe', async () => {
            mockRepo.findById.mockResolvedValue(null);

            await expect(service.obtenerUsuarioPorId('xxx')).rejects.toThrow(NotFoundError);
        });
    });

    describe('actualizarUsuario', () => {
        it('actualiza y devuelve el usuario si existe', async () => {
            const actualizado = { id: '1', nombre: 'Nuevo', email: 'nuevo@gmail.com', rol: TipoUsuario.ANFITRION };
            mockRepo.updateById.mockResolvedValue(actualizado);

            const result = await service.actualizarUsuario('1', { nombre: 'Nuevo' });

            expect(result).toEqual({
                id: '1', nombre: 'Nuevo', email: 'nuevo@gmail.com', rol: TipoUsuario.ANFITRION
            });
        });

        it('lanza error si no se encuentra el usuario', async () => {
            mockRepo.updateById.mockResolvedValue(null);

            await expect(service.actualizarUsuario('xxx', { nombre: 'Nuevo' })).rejects.toThrow(NotFoundError);
        });
    });

    describe('eliminarUsuario', () => {
        it('devuelve true si se eliminó', async () => {
            mockRepo.deleteById.mockResolvedValue(true);

            const result = await service.eliminarUsuario('1');

            expect(result).toBe(true);
        });

        it('lanza error si no se encuentra el usuario', async () => {
            mockRepo.deleteById.mockResolvedValue(false);

            await expect(service.eliminarUsuario('1')).rejects.toThrow(NotFoundError);
        });
    });
});
