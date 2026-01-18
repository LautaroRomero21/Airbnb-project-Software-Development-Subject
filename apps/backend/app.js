import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './docs/swaggerConfig.js';
import cors from 'cors';
import path from 'path';
import cron from 'node-cron';
import reservaRoutes from './routes/ReservaRoutes.js';
import notificacionRoutes from './routes/NotificacionRoutes.js';
import usuarioRoutes from './routes/UsuarioRoutes.js';
import alojamientoRoutes from './routes/AlojamientoRoutes.js';
import healthRoutes from './routes/HealthRoutes.js';
import { ReservaService } from './services/ReservaService.js';

const app = express();

// PROGRAMAMOS NOTIFICACIONES DE RECORDATORIO DE CHECKIN Y CHECKOUT a las 8:00

if (process.env.NODE_ENV !== 'test') {
    cron.schedule('0 8 * * *', async () => {
        const service = new ReservaService();
        const cantidad = await service.generarNotificacionesDeRecordatorio();
        console.log(`Recordatorios diarios generados: ${cantidad}`);
    });
}

// Middleware de CORS primero
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3001',
}));


// Servir archivos estaticos desde la carpeta "images"
app.use('/fotos', express.static(path.join(process.cwd(), 'images')));

// Middleware para leer JSON
app.use(express.json());

// Documentacion Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rutas
app.use('/health', healthRoutes);
app.use('/usuarios', usuarioRoutes);
app.use('/alojamientos', alojamientoRoutes);
app.use('/reservas', reservaRoutes);
app.use('/notificaciones', notificacionRoutes);

app.use((err, req, res, next) => {
    console.error(err.stack);

    const status = err.status || 400;

    res.status(status).json({
        mensaje: err.message || 'Error interno del servidor',
    });
});

export default app;
