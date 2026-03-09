const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// POST /auth/register — Cria um novo usuário
router.post('/register', register);

// POST /auth/login — Autentica e retorna o JWT
router.post('/login', login);

module.exports = router;
