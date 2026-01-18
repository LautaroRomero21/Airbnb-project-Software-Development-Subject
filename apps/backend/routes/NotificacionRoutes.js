import express from 'express';
import { NotificacionController } from '../controllers/NotificacionController.js';

const router = express.Router();
const controller = new NotificacionController();

/**
 * @swagger
 * tags:
 *   - name: Notificaciones
 *     description: Endpoints relacionados con las notificaciones de usuarios
 */

/**
 * @swagger
 * /notificaciones/no-leidas/{usuarioId}:
 *   get:
 *     summary: Obtener notificaciones no leídas
 *     description: Devuelve todas las notificaciones no leídas para un usuario.
 *     tags:
 *       - Notificaciones
 *     parameters:
 *       - in: path
 *         name: usuarioId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del usuario para obtener sus notificaciones no leídas.
 *     responses:
 *       200:
 *         description: Lista de notificaciones no leídas.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Notificacion'
 *       404:
 *         description: No se encontraron notificaciones.
 */
router.get('/no-leidas/:usuarioId', (req, res, next) => controller.obtenerNoLeidas(req, res, next));

/**
 * @swagger
 * /notificaciones/leidas/{usuarioId}:
 *   get:
 *     summary: Obtener notificaciones leídas
 *     description: Devuelve todas las notificaciones leídas para un usuario.
 *     tags:
 *       - Notificaciones
 *     parameters:
 *       - in: path
 *         name: usuarioId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del usuario para obtener sus notificaciones leídas.
 *     responses:
 *       200:
 *         description: Lista de notificaciones leídas.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Notificacion'
 *       404:
 *         description: No se encontraron notificaciones.
 */
router.get('/leidas/:usuarioId', (req, res, next) => controller.obtenerLeidas(req, res, next));

/**
 * @swagger
 * /notificaciones/{id}/marcar-como-leida:
 *   patch:
 *     summary: Marcar notificación como leída
 *     description: Cambia el estado de una notificación a leída.
 *     tags:
 *       - Notificaciones
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la notificación a marcar como leída.
 *     responses:
 *       200:
 *         description: Notificación marcada como leída exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Notificación marcada como leída
 *                 notificacion:
 *                   $ref: '#/components/schemas/Notificacion'
 *       404:
 *         description: Notificación no encontrada.
 */
router.patch('/:id/marcar-como-leida', (req, res, next) => controller.marcarComoLeida(req, res, next));

export default router;
