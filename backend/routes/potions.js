const express = require('express');
const authMiddleware = require('../middleware/auth');

module.exports = (Potion) => {
  const router = express.Router();

  // List all potions
  router.get('/', async (req, res) => {
    try {
      const potions = await Potion.findAll();
      res.json(potions);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Add a new potion
  router.post('/', authMiddleware, async (req, res) => {
    try {
      const { name, description, image, price } = req.body;
      
      if (!name || !description || !image || !price) {
        return res.status(400).json({ error: 'All fields are required' });
      }

      const potion = await Potion.create({
        name,
        description,
        image,
        price
      });

      res.status(201).json(potion);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Remove a potion
  router.delete('/:id', authMiddleware, async (req, res) => {
    try {
      const { id } = req.params;
      const potion = await Potion.findByPk(id);
      
      if (!potion) {
        return res.status(404).json({ error: 'Potion not found' });
      }

      await potion.destroy();
      res.status(204).send();
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  return router;
};
