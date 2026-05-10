import express from "express";
import SedeController from "../controllers/sede.controller.js";
import SedeService from "../services/sede.service.js";
import SedeRepository from "../repositories/sede.repository.js";

const sedeRepository = new SedeRepository();
const sedeService = new SedeService(sedeRepository);
const sedeController = new SedeController(sedeService);

const router = express.Router();

router
  .route("/")
  .post((req, res) => sedeController.create(req, res))

router
  .route("/:id")
  .delete((req, res) => sedeController.delete(req, res));

export default router;