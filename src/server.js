require('dotenv').config();
const express = require('express');
const sequelize = require('./models'); 

const memberRoutes = require('./routes/memberRoutes');
const tournamentRoutes = require('./routes/tournamentRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Golf Club API is running' });
});

app.use('/api/members', memberRoutes);
app.use('/api/tournaments', tournamentRoutes);

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');

    await sequelize.sync();
    console.log('Models synchronized with the database.');

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error(' Unable to start server:', error.message);
    process.exit(1);
  }
}

startServer();
