import express from 'express';
import PlanController from '../controllers/plan.controller.js';

const planController = new PlanController();
const router = express.Router();

router
    .route('/')
    .get((req, res, next) => planController.getPlanes(req, res, next))
    .post((req, res, next) => planController.createPlan(req, res, next));

router
    .route('/:id')
    .get((req, res, next) => planController.getPlanById(req, res, next))
    .delete((req, res, next) => planController.deletePlan(req, res, next));

export default router;
