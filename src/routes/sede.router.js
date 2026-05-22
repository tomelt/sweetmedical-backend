import express from "express";
import SedeController from "../controllers/sede.controller.js";

const sedeController = new SedeController();
const router = express.Router();

router
  .route("/")
  .post((req, res, next) => sedeController.create(req, res, next));

router
  .route("/:id")
  .delete((req, res, next) => sedeController.delete(req, res, next));

export default router;