import express from 'express';
import { AlojamientoController } from '../controllers/AlojamientoController.js';

const router = express.Router();
const controller = new AlojamientoController();

/**
 * @swagger
 * /alojamientos:
 *   get:
 *     summary: Obtener una lista de alojamientos con filtros y paginación
 *     tags:
 *       - Alojamientos
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Número de página para paginación
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Cantidad de alojamientos por página
 *       - in: query
 *         name: ciudad
 *         schema:
 *           type: string
 *         description: Nombre de la ciudad
 *       - in: query
 *         name: pais
 *         schema:
 *           type: string
 *         description: Nombre del país
 *       - in: query
 *         name: minPrecio
 *         schema:
 *           type: number
 *         description: Precio mínimo por noche
 *       - in: query
 *         name: maxPrecio
 *         schema:
 *           type: number
 *         description: Precio máximo por noche
 *       - in: query
 *         name: capacidad
 *         schema:
 *           type: integer
 *         description: Capacidad mínima de huéspedes
 *       - in: query
 *         name: caracteristicas
 *         schema:
 *           type: string
 *         description: "Características filtradas (ej: WIFI,MASCOTAS_PERMITIDAS)"
 *       - in: query
 *         name: moneda
 *         schema:
 *           type: string
 *         description: "Código de moneda (ej: USD, PESO_ARG, EURO)"
 *       - in: query
 *         name: destacado
 *         schema:
 *           type: boolean
 *         description: Filtrar solo alojamientos destacados (true o false)
 *       - in: query
 *         name: fechaInicio
 *         schema:
 *           type: string
 *           format: date
 *         description: Fecha de entrada (ISO)
 *       - in: query
 *         name: fechaFin
 *         schema:
 *           type: string
 *           format: date
 *         description: Fecha de salida (ISO)
 *       - in: query
 *         name: latitud
 *         schema:
 *           type: number
 *         description: Latitud para búsqueda geográfica
 *       - in: query
 *         name: longitud
 *         schema:
 *           type: number
 *         description: Longitud para búsqueda geográfica
 *       - in: query
 *         name: radioKm
 *         schema:
 *           type: number
 *         description: Radio en kilómetros para búsqueda geográfica
 *     responses:
 *       200:
 *         description: Lista paginada de alojamientos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                   example: 42
 *                 page:
 *                   type: integer
 *                   example: 1
 *                 limit:
 *                   type: integer
 *                   example: 10
 *                 resultados:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Alojamiento'
 *       400:
 *         description: Error en los parámetros de la consulta
 */
router.get('/', (req, res, next) => controller.buscarAlojamientos(req, res, next));

/**
 * @swagger
 * /alojamientos/{id}:
 *   get:
 *     summary: Obtener un alojamiento por ID
 *     tags:
 *       - Alojamientos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del alojamiento
 *     responses:
 *       200:
 *         description: Alojamiento encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Alojamiento'
 *       404:
 *         description: Alojamiento no encontrado
 */
router.get('/:id', (req, res, next) => controller.obtenerAlojamientoPorId(req, res, next));

/**
 * @swagger
 * /alojamientos/{id}/fechas-ocupadas:
 *   get:
 *     summary: Obtener fechas ocupadas de un alojamiento
 *     tags:
 *       - Alojamientos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del alojamiento
 *     responses:
 *       200:
 *         description: Fechas ocupadas del alojamiento
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 fechasOcupadas:
 *                   type: array
 *                   items:
 *                     type: string
 *                     format: date
 *                   example: ["2025-06-24", "2025-06-25"]
 *       400:
 *         description: Error al obtener las fechas ocupadas
 */

router.get('/:id/fechas-ocupadas', (req, res, next) => controller.obtenerFechasOcupadas(req, res, next));

export default router;
