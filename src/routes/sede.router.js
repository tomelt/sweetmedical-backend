import express from "express";
import SedeController from "../controllers/sede.controller.js";

const sedeController = new SedeController();
import SedeService from "../services/sede.service.js";
import SedeRepository from "../repositories/sede.repository.js";

const sedeRepository = new SedeRepository();
const sedeService = new SedeService(sedeRepository);
const sedeController = new SedeController(sedeService);

const router = express.Router();

router
  .route("/")
  .post((req, res, next) => sedeController.create(req, res, next));

router
  .route("/:id")
  .delete((req, res, next) => sedeController.delete(req, res, next));

export default router;