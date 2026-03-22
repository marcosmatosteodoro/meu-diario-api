import express from 'express';
import { WeightController } from '../controllers/weightController.js';
// Middlewares de validação

const router = express.Router();
// GET /api/pesos - Buscar todos os pesos
router.get('/', WeightController.getWeightList);

// GET /api/pesos/:id - Buscar peso por ID
router.get('/:id', WeightController.getWeightById);

// POST /api/pesos - Criar novo peso
router.post('/', WeightController.createWeight);

// PUT /api/pesos/:id - Atualizar peso por ID
router.put('/:id', WeightController.updateWeight);

// DELETE /api/pesos/:id - Deletar peso por ID
router.delete('/:id', WeightController.deleteWeight);

export default router;
