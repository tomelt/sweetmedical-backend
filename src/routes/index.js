import express from "express";
import turnoRouter from "./turno.router.js";
import medicoRouter from "./medico.router.js";
import notificacionRouter from "./notificacionRouter.js"
import sedeRouter from "./sede.router.js";
import servicioRouter from "./servicios.router.js"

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

export default router;
