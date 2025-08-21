const express = require('express');
const router = express.Router();
const { Recipe } = require('../models') || require('../models').Recipe;
const { Op, Sequelize } = require('sequelize');

// GET /api/recipes?page=1&limit=10
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page -1) * limit;

    const { count, rows } = await Recipe.findAndCountAll({
      order: [['rating', 'DESC']],
      limit,
      offset
    });

    res.json({ page, limit, total: count, data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/recipes/search?...filters...
router.get('/search', async (req, res) => {
  try {
    const { title, cuisine, rating, total_time, calories } = req.query;
    const where = {};

    if (title) {
      where.title = { [Op.like]: `%${title}%` };
    }
    if (cuisine) {
      where.cuisine = cuisine;
    }
    if (rating) {
      // rating filter like '>=4.5' or '<=3' or '=4'
      const m = rating.match(/(>=|<=|=|>|<)?\s*(\d+(?:\.\d+)?)/);
      if (m) {
        const opStr = m[1] || '=';
        const val = parseFloat(m[2]);
        const op = opStr === '>=' ? Op.gte : opStr === '<=' ? Op.lte : opStr === '>' ? Op.gt : opStr === '<' ? Op.lt : Op.eq;
        where.rating = { [op]: val };
      }
    }
    if (total_time) {
      const m = total_time.match(/(>=|<=|=|>|<)?\s*(\d+)/);
      if (m) {
        const opStr = m[1] || '=';
        const val = parseInt(m[2]);
        const op = opStr === '>=' ? Op.gte : opStr === '<=' ? Op.lte : opStr === '>' ? Op.gt : opStr === '<' ? Op.lt : Op.eq;
        where.total_time = { [op]: val };
      }
    }

    // calories is nested in nutrients JSON -> nutrients.calories
    const having = [];
    const replacements = {};
    let includeCalories = false;
    if (calories) {
      includeCalories = true;
      // parse e.g. '<=400'
      const m = calories.match(/(>=|<=|=|>|<)?\s*(\d+(?:\.\d+)?)/);
      if (m) {
        const opStr = m[1] || '=';
        const val = parseFloat(m[2]);
        // We'll filter using JSON_EXTRACT in raw where clause
        const opSql = opStr === '>=' ? '>=' : opStr === '<=' ? '<=' : opStr === '>' ? '>' : opStr === '<' ? '<' : '=';
        having.push(Sequelize.literal(`JSON_EXTRACT(nutrients, '$.calories') ${opSql} ${val}`));
      }
    }

    const results = await Recipe.findAll({
      where,
      attributes: { include: [] },
      where: where,
      // if calories filter present add where via literal
      ...(includeCalories ? { where: Sequelize.and(where, ...having) } : {})
    });

    res.json({ data: results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
