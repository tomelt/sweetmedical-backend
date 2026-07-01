import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";

import router from "./routes/index.js";
import errorHandler from "./middleware/error.handler.middleware.js";
import swaggerSpec from './config/swagger.js';


const app = express();

app.use(express.json());

app.use(cors({
  origin: [
    'http://localhost:3001',
    'http://localhost:3000',
    'https://sweetmedicalgrupo1.netlify.app',
    'https://2026-1c-frontend-mn-grupo-01.vercel.app'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  credentials: true
}));

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

app.use(router);
app.use(errorHandler);

export default app;