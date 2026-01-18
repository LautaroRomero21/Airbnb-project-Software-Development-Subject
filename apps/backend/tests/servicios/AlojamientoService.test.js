import { AlojamientoService } from '../../services/AlojamientoService.js';
import { BadRequestError, NotFoundError } from '../../utils/AppError.js';
import { AlojamientoRepository } from '../../models/repositories/AlojamientoRepository.js';

jest.mock('../../models/repositories/AlojamientoRepository.js');

describe('AlojamientoService', () => {
    let service;
    let mockRepo;

    beforeEach(() => {
        mockRepo = {
            buscarConFiltros: jest.fn(),
            buscarPorId: jest.fn()
        };
        AlojamientoRepository.mockImplementation(() => mockRepo);
        service = new AlojamientoService();
    });

    describe('buscarAlojamientos', () => {
        it('devuelve alojamientos filtrados correctamente', async () => {
            const filtros = {
                ciudad: 'Buenos Aires',
                pais: 'Argentina',
                minPrecio: '100',
                maxPrecio: '500',
                capacidad: '2',
                caracteristicas: 'WiFi,Piscina',
                moneda: 'PESO_ARG',
                page: '1',
                limit: '2'
            };

            const resultadosMock = [{ nombre: 'Depto 1' }, { nombre: 'Depto 2' }];
            mockRepo.buscarConFiltros.mockResolvedValue({
                total: 2,
                resultados: resultadosMock
            });

            const resultado = await service.buscarAlojamientos(filtros);

            expect(mockRepo.buscarConFiltros).toHaveBeenCalled();
            expect(resultado.total).toBe(2);
            expect(resultado.page).toBe(1);
            expect(resultado.limit).toBe(2);
            expect(resultado.resultados).toEqual(resultadosMock);
        });

        it('lanza error si page o limit no son números', async () => {
            const filtros = { page: 'uno', limit: 'diez' };

            await expect(service.buscarAlojamientos(filtros))
                .rejects
                .toThrow(BadRequestError);
        });
    });

    describe('obtenerAlojamientoPorId', () => {
        it('devuelve alojamiento si existe', async () => {
            const alojamientoMock = { nombre: 'Cabaña 1' };
            mockRepo.buscarPorId.mockResolvedValue(alojamientoMock);

            const resultado = await service.obtenerAlojamientoPorId('abc123');

            expect(mockRepo.buscarPorId).toHaveBeenCalledWith('abc123');
            expect(resultado).toEqual(alojamientoMock);
        });

        it('lanza error si no existe el alojamiento', async () => {
            mockRepo.buscarPorId.mockResolvedValue(null);

            await expect(service.obtenerAlojamientoPorId('noexiste'))
                .rejects
                .toThrow(NotFoundError);
        });
    });
});
