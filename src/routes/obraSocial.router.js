import express from 'express';
import ObraSocialController from '../controllers/obraSocial.controller.js';

const obraSocialController = new ObraSocialController();
const router = express.Router();

router
    .route('/')
    .get((req, res, next) => obraSocialController.getObrasSociales(req, res, next));

export default router;
