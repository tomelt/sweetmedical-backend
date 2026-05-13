import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";

import router from "./routes/index.js";
import errorHandler from "./middleware/error.handler.middleware.js";
import swaggerSpec from './config/swagger.js';


const app = express();

app.use(express.json());
app.use(cors());

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

app.use(router);
app.use(errorHandler);

export default app;
