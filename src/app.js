import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";

import router from "./routes/index.js";
import errorHandler from "./middleware/error.handler.middleware.js";
import swaggerSpec from './config/swagger.js';


const app = express();

app.use(express.json());

//TODO VER QUE ESTE BIEN
app.use(cors({
    origin: 'http://localhost:3001',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    credentials: true
    }
));

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

app.use(router);
app.use(errorHandler);

export default app;