import express from 'express';
// Rotas
import authRouter from './routes/authRouter.js';
import userRoutes from './routes/userRouter.js';
import weightRouter from './routes/weightRouter.js';
// Controladores
import { healthCheck, welcome } from './controllers/healthController.js';
// Middlewares de validação
// import isLoggedIn from './middlewares/auth/isLoggedIn.js';
// import adminOnly from './middlewares/adminOnly.js';

const router = express.Router();

router.get('/', welcome);
router.get('/health', healthCheck);
router.use('/auth', authRouter);
router.use('/users', userRoutes);
router.use('/weights', weightRouter);

export default router;
