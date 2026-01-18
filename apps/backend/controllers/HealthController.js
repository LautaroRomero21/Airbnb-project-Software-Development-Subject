import os from 'os';
import mongoose from 'mongoose';

export const checkHealth = (req, res) => {
    const uptime = process.uptime();
    const memoryUsage = process.memoryUsage();
    const loadAverage = os.loadavg()[0];
    const mongoStatus = mongoose.connection.readyState; // 1 = conectado

    // Limites
    const memoryLimitMB = 500;
    const loadLimit = os.cpus().length * 1.5;
    const uptimeLimit = 10;

    const checks = {
        memoryOK: memoryUsage.rss / 1024 / 1024 < memoryLimitMB,
        loadOK: loadAverage < loadLimit,
        uptimeOK: uptime > uptimeLimit,
        mongoOK: mongoStatus === 1
    };

    const isHealthy = Object.values(checks).every(Boolean);
    const statusCode = isHealthy ? 200 : 503;

    res.status(statusCode).json({
        status: isHealthy ? 'OK' : 'UNHEALTHY',
        timestamp: new Date(),
        uptime: `${uptime.toFixed(2)} segundos`,
        memoryUsage: {
            rss: `${(memoryUsage.rss / 1024 / 1024).toFixed(2)} MB`,
            heapUsed: `${(memoryUsage.heapUsed / 1024 / 1024).toFixed(2)} MB`,
            heapTotal: `${(memoryUsage.heapTotal / 1024 / 1024).toFixed(2)} MB`,
        },
        server: {
            hostname: os.hostname(),
            platform: os.platform(),
            arch: os.arch(),
            cpus: os.cpus().length,
            loadAverage: os.loadavg()
        },
        mongo: {
            status: mongoStatus === 1 ? 'Connected' : 'Disconnected',
            readyState: mongoStatus
        },
        version: '1.0.0',
        checks
    });
};
