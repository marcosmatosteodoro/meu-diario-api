import express from 'express';
import { UserController } from '../controllers/userController.js';
// Middlewares de validação

const router = express.Router();
// GET /api/usuarios - Buscar todos os usuários
router.get('/', UserController.getUserList);

// GET /api/usuarios/:id - Buscar usuário por ID
router.get('/:id', UserController.getUserById);

// POST /api/usuarios - Criar novo usuário
router.post('/', UserController.createUser);

// PUT /api/usuarios/:id - Atualizar usuário por ID
router.put('/:id', UserController.updateUser);

// DELETE /api/usuarios/:id - Deletar usuário por ID
router.delete('/:id', UserController.deleteUser);

export default router;
