const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Registra um novo usuário
const register = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'username e password são obrigatórios' });
    }

    const userExists = await User.findOne({ username });
    if (userExists) {
      return res.status(409).json({ message: 'Usuário já existe' });
    }

    const user = await User.create({ username, password });

    return res.status(201).json({
      message: 'Usuário criado com sucesso',
      username: user.username,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Erro interno do servidor', error: error.message });
  }
};

// Autentica o usuário e retorna o JWT
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'username e password são obrigatórios' });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: 'Credenciais inválidas' });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Credenciais inválidas' });
    }

    // Gera o token JWT com duração definida no .env
    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    return res.status(200).json({ token });
  } catch (error) {
    return res.status(500).json({ message: 'Erro interno do servidor', error: error.message });
  }
};

module.exports = { register, login };
