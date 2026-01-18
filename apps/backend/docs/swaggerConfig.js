import swaggerJSDoc from 'swagger-jsdoc';

const swaggerDefinition = {
    openapi: '3.0.0',
    info: {
        title: 'API de Reservas de Alojamiento',
        version: '1.0.0',
        description: 'Documentación de la API para gestionar alojamientos y reservas',
    },
    servers: [
        {
            url: 'http://localhost:3000',
            description: 'Servidor local',
        },
    ],
};

const options = {
    swaggerDefinition,
    apis: ['./routes/*.js', './docs/schemas.js'],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
