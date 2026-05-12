import express from "express";
import turnoRouter from "./turno.router.js";
import medicoRouter from "./medico.router.js";
import notificacionRouter from "./notificacionRouter.js"

const router = express.Router();
router.use("/turno", turnoRouter);
router.use("/medicos", medicoRouter);
router.use("/usuarios", notificacionRouter);

export default router;
