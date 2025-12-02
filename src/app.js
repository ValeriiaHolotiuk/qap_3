const express = require('express');
const memberRoutes = require('./routes/memberRoutes');
const tournamentRoutes = require('./routes/tournamentRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Golf Club API is running' });
});

app.use('/api/members', memberRoutes);
app.use('/api/tournaments', tournamentRoutes);

module.exports = app;
