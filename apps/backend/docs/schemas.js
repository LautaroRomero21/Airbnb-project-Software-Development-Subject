
/**
 * @swagger
 * components:
 *   schemas:
 *     Alojamiento:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: ID único del alojamiento
 *         nombre:
 *           type: string
 *           description: Nombre del alojamiento
 *         ubicacion:
 *           type: string
 *           description: Ubicación del alojamiento
 *         descripcion:
 *           type: string
 *           description: Descripción del alojamiento
 *         precioPorNoche:
 *           type: number
 *           format: float
 *           description: Precio por noche
 *         caracteristicas:
 *           type: array
 *           items:
 *             type: string
 *           description: Lista de características
 *         disponible:
 *           type: boolean
 *           description: Si el alojamiento está disponible
 *       required:
 *         - nombre
 *         - ubicacion
 *         - precioPorNoche
 *         - disponible
 */
/**
 * @swagger
 * components:
 *   schemas:
 *     Usuario:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: ID único del usuario
 *         nombre:
 *           type: string
 *           description: Nombre del usuario
 *         email:
 *           type: string
 *           format: email
 *           description: Correo electrónico
 *         telefono:
 *           type: string
 *           description: Número de teléfono
 *         rol:
 *           type: string
 *           enum: [usuario, anfitrion, admin]
 *           description: Rol del usuario en la plataforma
 *       required:
 *         - nombre
 *         - email
 *         - rol
 */
/**
 * @swagger
 * components:
 *   schemas:
 *     Notificacion:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: ID único de la notificación
 *         mensaje:
 *           type: string
 *           description: Mensaje de la notificación
 *         leida:
 *           type: boolean
 *           description: Estado que indica si la notificación ha sido leída o no
 *         fechaCreacion:
 *           type: string
 *           format: date-time
 *           description: Fecha en que se creó la notificación
 *         usuarioId:
 *           type: string
 *           description: ID del usuario asociado con la notificación
 *       required:
 *         - mensaje
 *         - leida
 *         - fechaCreacion
 *         - usuarioId
 */
/**
 * @swagger
 * components:
 *   schemas:
 *     Reserva:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: ID único de la reserva
 *         alojamientoId:
 *           type: string
 *           description: ID del alojamiento reservado
 *         huespedId:
 *           type: string
 *           description: ID del huésped que realiza la reserva
 *         fechaInicio:
 *           type: string
 *           format: date
 *           description: Fecha de inicio de la reserva
 *         fechaFin:
 *           type: string
 *           format: date
 *           description: Fecha de finalización de la reserva
 *         estado:
 *           type: string
 *           enum: [pendiente, aceptada, cancelada]
 *           description: Estado de la reserva
 *         motivoCancelacion:
 *           type: string
 *           description: Motivo de cancelación (si la reserva está cancelada)
 *       required:
 *         - alojamientoId
 *         - huespedId
 *         - fechaInicio
 *         - fechaFin
 *         - estado
 */
