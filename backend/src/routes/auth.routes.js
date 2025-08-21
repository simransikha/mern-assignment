
import { Router } from 'express';
import { login, signup } from '../controllers/auth.controller.js';
import { body } from 'express-validator';

const router = Router();

router.post(
  '/login',
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  (req, res, next) => next(),
  login
);

router.post(
  '/signup',
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  (req, res, next) => next(),
  signup
);

export default router;
