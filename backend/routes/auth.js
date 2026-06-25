const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.JWT_SECRET || 'segredoshhh';

module.exports = (User) => {
  const router = express.Router();

  router.post('/login', async (req, res) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: 'Usuário e senha são obrigatórios' });
      }

      // Find user
      const user = await User.findOne({ where: { username } });
      if (!user) {
        return res.status(401).json({ error: 'Credenciais inválidas' });
      }

      // Check password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ error: 'Credenciais inválidas' });
      }

      // Generate JWT
      const token = jwt.sign(
        { id: user.id, username: user.username, isAdmin: user.isAdmin },
        SECRET_KEY,
        { expiresIn: '1h' }
      );

      res.json({
        message: 'Login bem-sucedido',
        token,
        user: {
          id: user.id,
          username: user.username,
          isAdmin: user.isAdmin,
        }
      });
    } catch (error) {
      console.error('Erro no login:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  });

  return router;
};
