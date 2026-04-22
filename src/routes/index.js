import express from 'express';
import turnoRouter from './turno.router.js'
import disponibilidadesRouter from "./disponibilidad.router.js";

const router = express.Router();
router.use('/turno', turnoRouter);
router.use("/medicos", disponibilidadesRouter);

export default router;
