import express from "express";
import UsuarioController from "../controllers/usuario.controller.js";

const usuarioController = new UsuarioController();
const router = express.Router();

// /usuario
router
    .route("/")
    .get((req, res, next) => usuarioController.getUsuarios(req, res, next))
    .post((req, res, next) => usuarioController.createUsuario(req, res, next));

router 
    .route("/:id")
    .get((req, res, next) => usuarioController.getUsuarioById(req, res, next))
    .patch((req, res, next) => usuarioController.updateUsuario(req, res, next))
    .delete((req, res, next) => usuarioController.deleteUsuario(req, res, next)); //solo para probar la DB

router
    .route("/login")
    .post((req, res, next) => usuarioController.login(req, res, next));

export default router; 