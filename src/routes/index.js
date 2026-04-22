import express from 'express';
import turnoRouter from './turno.router.js'
import disponibilidadesRoutes from "./disponibilidadesRoutes.js";

const router = express.Router();
router.use(turnoRouter);

router.use("/medicos", disponibilidadesRoutes);

export default router;
