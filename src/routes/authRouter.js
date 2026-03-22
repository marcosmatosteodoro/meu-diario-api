import express from 'express';
import { validateLoginParams } from '../middlewares/auth/validateLoginParams.js';
import { validateRefreshTokenParams } from '../middlewares/auth/validateRefreshTokenParams.js';
import { LoginService } from '../services/auth/loginService.js';
import { LogoutService } from '../services/auth/logoutService.js';
import { RefreshTokenService } from '../services/auth/refreshTokenService.js';
import UserRepository from '../repositories/userRepository.js';

const router = express.Router();

// POST /auth/login
router.post('/login', validateLoginParams, async (req, res) => {
  try {
    const { email, senha } = req.body;
    const service = new LoginService(UserRepository, email, senha);
    const result = await service.execute();

    if (!result) {
      return res.status(401).json({ message: 'Email ou senha inválidos' });
    }

    return res.status(200).json(result);
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Erro ao fazer login' });
  }
});

// POST /auth/logout
router.post('/logout', validateRefreshTokenParams, async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const service = new LogoutService(refreshToken);
    await service.execute();

    return res.status(200).json({ message: 'Logout realizado com sucesso' });
  } catch (error) {
    console.error('Logout error:', error);
    return res.status(500).json({ message: 'Erro ao fazer logout' });
  }
});

// POST /auth/refresh-token
router.post('/refresh-token', validateRefreshTokenParams, async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const service = new RefreshTokenService(refreshToken);
    const result = await service.execute();

    if (!result) {
      return res.status(401).json({ message: 'Token de atualização inválido' });
    }

    return res.status(200).json(result);
  } catch (error) {
    console.error('Refresh token error:', error);
    return res.status(500).json({ message: 'Erro ao renovar token' });
  }
});

export default router;
