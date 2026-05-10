import express from "express";
import turnoRouter from "./turno.router.js";
import medicoRouter from "./medico.router.js";
import pacienteRouter from "./paciente.router.js";
import usuarioRouter from "./usuario.router.js";

const router = express.Router();
router.use("/turno", turnoRouter);
router.use("/medicos", medicoRouter);
router.use("/paciente", pacienteRouter);
router.use("/usuario", usuarioRouter);

export default router;
