import express from "express";
import turnoRouter from "./turno.router.js";
import pacienteRouter from "./paciente.router.js";
import usuarioRouter from "./usuario.router.js";
import medicoRouter from "./medico.router.js";
import notificacionRouter from "./notificacionRouter.js"
import sedeRouter from "./sede.router.js";
import servicioRouter from "./servicios.router.js"
import planRouter from "./plan.router.js";
import obraSocialRouter from "./obraSocial.router.js";

const router = express.Router();
router.use("/healthcheck", (req, res) => {
    res.status(200);
    res.json({
        status: "ok",
    });
})

router.use("/turnos", turnoRouter);
router.use("/medicos", medicoRouter);
router.use("/usuarios", notificacionRouter);
router.use("/sedes", sedeRouter);
router.use("/servicios", servicioRouter);
router.use("/pacientes", pacienteRouter);
router.use("/usuarios", usuarioRouter);
router.use("/planes", planRouter);
router.use("/obras-sociales", obraSocialRouter);

export default router;
