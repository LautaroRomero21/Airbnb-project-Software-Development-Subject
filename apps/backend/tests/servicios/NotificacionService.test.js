import { NotificacionService } from '../../services/NotificacionService.js';
import { NotFoundError, BadRequestError } from '../../utils/AppError.js';

describe('NotificacionService', () => {
    let service;
    let mockRepo;

    const usuarioId = 'user123';
    const notificacionId = 'notif123';

    beforeEach(() => {
        mockRepo = {
            obtenerPorUsuarioYEstado: jest.fn(),
            buscarPorId: jest.fn(),
            marcarComoLeida: jest.fn(),
        };

        service = new NotificacionService();
        service.repo = mockRepo; // Inyectamos el mock
    });

    describe('obtenerNoLeidas', () => {
        it('devuelve las notificaciones no leídas del usuario', async () => {
            const mockNotificaciones = [{ id: 1, leida: false }];
            mockRepo.obtenerPorUsuarioYEstado.mockResolvedValue(mockNotificaciones);

            const resultado = await service.obtenerNoLeidas(usuarioId);

            expect(mockRepo.obtenerPorUsuarioYEstado).toHaveBeenCalledWith(usuarioId, false);
            expect(resultado).toEqual(mockNotificaciones);
        });
    });

    describe('obtenerLeidas', () => {
        it('devuelve las notificaciones leídas del usuario', async () => {
            const mockNotificaciones = [{ id: 2, leida: true }];
            mockRepo.obtenerPorUsuarioYEstado.mockResolvedValue(mockNotificaciones);

            const resultado = await service.obtenerLeidas(usuarioId);

            expect(mockRepo.obtenerPorUsuarioYEstado).toHaveBeenCalledWith(usuarioId, true);
            expect(resultado).toEqual(mockNotificaciones);
        });
    });

    describe('marcarComoLeida', () => {
        it('marca como leída una notificación válida', async () => {
            const notificacion = { _id: notificacionId, leida: false };
            const notificacionActualizada = { _id: notificacionId, leida: true };

            mockRepo.buscarPorId.mockResolvedValue(notificacion);
            mockRepo.marcarComoLeida.mockResolvedValue(notificacionActualizada);

            const resultado = await service.marcarComoLeida(notificacionId);

            expect(mockRepo.buscarPorId).toHaveBeenCalledWith(notificacionId);
            expect(mockRepo.marcarComoLeida).toHaveBeenCalledWith(notificacionId);
            expect(resultado).toEqual(notificacionActualizada);
        });

        it('lanza error si la notificación no existe', async () => {
            mockRepo.buscarPorId.mockResolvedValue(null);

            await expect(service.marcarComoLeida(notificacionId))
                .rejects
                .toThrow(NotFoundError);

            expect(mockRepo.buscarPorId).toHaveBeenCalledWith(notificacionId);
        });

        it('lanza error si ya estaba leída', async () => {
            const notificacion = { _id: notificacionId, leida: true };
            mockRepo.buscarPorId.mockResolvedValue(notificacion);

            await expect(service.marcarComoLeida(notificacionId))
                .rejects
                .toThrow(BadRequestError);

            expect(mockRepo.buscarPorId).toHaveBeenCalledWith(notificacionId);
        });
    });
});
