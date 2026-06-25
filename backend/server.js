const express = require('express');
const cors = require('cors');
const { Sequelize } = require('sequelize');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Database connection
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: ':memory:',
  logging: false,
});

// Pass sequelize instance to req
app.use((req, res, next) => {
  req.sequelize = sequelize;
  next();
});

// Import models
const Potion = require('./models/Potion')(sequelize);
const User = require('./models/User')(sequelize);

// Routes
const potionRoutes = require('./routes/potions');
const authRoutes = require('./routes/auth');

app.use('/api/potions', potionRoutes(Potion));
app.use('/api/auth', authRoutes(User));

// Seed initial data
const seedDatabase = require('./seed');

// Sync database and start server
sequelize.sync({ force: true }).then(async () => {
  console.log('Database synced.');
  await seedDatabase(Potion, User);
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Unable to connect to the database:', err);
});
