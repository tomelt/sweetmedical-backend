import express from "express";
import { NotificacionController } from "../controllers/notificacion.controller.js";

const notificacionController = new NotificacionController();

const router = express.Router();

router
  .route("/:usuarioId/notificaciones")
  .get((req, res, next) => notificacionController.getNotificaciones(req, res, next))
  .post((req, res, next) => notificacionController.createNotificacion(req, res, next))

router
  .route("/:usuarioId/notificaciones/:idNotificacion")
  .patch((req,res, next) => notificacionController.updateNotificacion(req, res, next) )

export default router;
