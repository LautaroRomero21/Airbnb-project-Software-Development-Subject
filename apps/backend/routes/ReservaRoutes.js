import express from 'express';
import { ReservaController } from '../controllers/ReservaController.js';
import { ReservaService } from '../services/ReservaService.js';

const router = express.Router();
const controller = new ReservaController();

/**
 * @swagger
 * /reservas/crear:
 *   post:
 *     summary: Crear una nueva reserva
 *     tags:
 *       - Reservas
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - alojamientoId
 *               - huespedId
 *               - fechaInicio
 *               - fechaFin
 *               - cantHuespedes
 *             properties:
 *               alojamientoId:
 *                 type: string
 *               huespedId:
 *                 type: string
 *               fechaInicio:
 *                 type: string
 *                 format: date
 *               fechaFin:
 *                 type: string
 *                 format: date
 *               cantHuespedes:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Reserva creada exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Reserva'
 *       400:
 *         description: Datos inválidos.
 */
router.post('/crear', (req, res, next) => controller.crearReserva(req, res, next));

/**
 * @swagger
 * /reservas/{id}/aceptar:
 *   patch:
 *     summary: Aceptar una reserva
 *     tags:
 *       - Reservas
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la reserva a aceptar
 *     responses:
 *       200:
 *         description: Reserva aceptada exitosamente
 *       404:
 *         description: Reserva no encontrada
 */
router.patch('/:id/aceptar', (req, res, next) => controller.aceptarReserva(req, res, next));

/**
 * @swagger
 * /reservas/{id}/cancelar:
 *   patch:
 *     summary: Cancelar una reserva
 *     tags:
 *       - Reservas
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la reserva a cancelar
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               motivo:
 *                 type: string
 *                 description: Motivo de la cancelación (opcional)
 *     responses:
 *       200:
 *         description: Reserva cancelada exitosamente
 *       400:
 *         description: Datos inválidos o reserva no cancelable
 *       404:
 *         description: Reserva no encontrada
 */
router.patch('/:id/cancelar', (req, res, next) => controller.cancelarReserva(req, res, next));

/**
 * @swagger
 * /reservas/usuario/{usuarioId}:
 *   get:
 *     summary: Obtener historial de reservas de un usuario
 *     tags:
 *       - Reservas
 *     parameters:
 *       - in: path
 *         name: usuarioId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Lista de reservas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Reserva'
 *       404:
 *         description: Usuario no encontrado
 */
router.get('/usuario/:usuarioId', (req, res, next) => controller.historialReservas(req, res, next));

/**
 * @swagger
 * /reservas/{id}/modificar:
 *   patch:
 *     summary: Modificar fechas de una reserva
 *     tags:
 *       - Reservas
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la reserva
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fechaInicio
 *               - fechaFin
 *               - cantHuespedes
 *             properties:
 *               fechaInicio:
 *                 type: string
 *                 format: date
 *               fechaFin:
 *                 type: string
 *                 format: date
 *               cantHuespedes:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Reserva modificada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Reserva'
 *       400:
 *         description: Error de validación
 *       404:
 *         description: Reserva no encontrada
 */
router.patch('/:id/modificar', (req, res, next) => controller.modificarReserva(req, res, next));

/**
 * @swagger
 * /reservas/anfitrion/{anfitrionId}:
 *   get:
 *     summary: Obtener reservas de alojamientos del anfitrión
 *     tags:
 *       - Reservas
 *     parameters:
 *       - in: path
 *         name: anfitrionId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del anfitrión
 *     responses:
 *       200:
 *         description: Lista de reservas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Reserva'
 *       404:
 *         description: Anfitrión no encontrado
 */
router.get('/anfitrion/:anfitrionId', (req, res, next) => controller.reservasDeAnfitrion(req, res, next));

/**
 * @swagger
 * /reservas/recordatorios/test:
 *   post:
 *     summary: Generar manualmente notificaciones de recordatorio de check-in/check-out
 *     tags:
 *       - Reservas
 *     responses:
 *       200:
 *         description: Notificaciones generadas exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: "Se generaron 5 notificaciones de recordatorio."
 *       500:
 *         description: Error del servidor
 */
router.post('/recordatorios/test', async (req, res) => {
    try {
        const service = new ReservaService();
        const count = await service.generarNotificacionesDeRecordatorio();
        res.json({ mensaje: `Se generaron ${count} notificaciones de recordatorio.` });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

export default router;
