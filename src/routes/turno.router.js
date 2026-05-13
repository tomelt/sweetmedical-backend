import express from "express";
import TurnoController from "../controllers/turno.controller.js";

const turnoController = new TurnoController();
const router = express.Router();

router
  .route("/disponibles")
  .get((req, res, next) => turnoController.getTurnosDisponibles(req, res, next));
  
router
  .route("/")
  .get((req, res, next) => turnoController.filtroTurnos(req, res, next)) // para el filter recibe query params
  .post((req, res, next) => turnoController.createTurno(req, res, next));

router
  .route("/:id")
  .get((req, res, next) => turnoController.getTurnoById(req, res, next))
  .patch((req, res, next) => turnoController.updateTurno(req, res, next))
  .delete((req, res, next) => turnoController.cancelarTurno(req, res, next));

export default router;
