const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();
const { sequelize } = require('./models');
const recipeRoutes = require('./routes/recipes');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/recipes', recipeRoutes);

const PORT = process.env.PORT || 4000;
async function start() {
  try {
    await sequelize.authenticate();
    console.log('DB connected.');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Unable to connect to DB:', err);
  }
}
start();
