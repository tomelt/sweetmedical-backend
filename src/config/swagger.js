import swaggerJSDoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "API SweetMedical",
            version: "1.0.0",
            description: "Documentación de la API"
        },
        servers: [
            {
                url: "http://localhost:3001"
            }
        ]
    },

    // Busca todos los routers
    apis: ["./src/routes/**/*.js"]    
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
//http://localhost:3001/api-docs