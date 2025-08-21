/*
Seed script: reads backend/data/US_recipes.json and inserts into MySQL.
Converts numeric NaN -> null before inserting.
Usage: node seed/seed.js
*/
const fs = require('fs');
const path = require('path');
require('dotenv').config();
const { sequelize, Recipe } = require('../models');
const dataFile = path.join(__dirname, '../data/US_recipes.json');


async function load() {
  const filePath = path.join(__dirname, '..', 'data', 'US_recipes.json');
  if (!fs.existsSync(filePath)) {
    console.error('Data file not found:', filePath);
    process.exit(1);
  }
  const raw = fs.readFileSync(filePath, 'utf-8');
  let data = JSON.parse(raw);

  // if JSON is an object map, convert to array of values
  if (!Array.isArray(data)) {
    data = Object.values(data);
  }

  const clean = data.map(r => {
    // normalize fields
    const parseNum = (v) => {
      if (v === null || v === undefined) return null;
      if (typeof v === 'number') {
        if (Number.isNaN(v)) return null;
        return v;
      }
      // try parse
      const num = Number(v);
      if (Number.isNaN(num)) return null;
      return num;
    };
    return {
      cuisine: r.cuisine || null,
      title: r.title || null,
      rating: parseNum(r.rating),
      prep_time: parseNum(r.prep_time),
      cook_time: parseNum(r.cook_time),
      total_time: parseNum(r.total_time),
      description: r.description || null,
      nutrients: r.nutrients || null,
      serves: r.serves || null
    };
  });

  try {
    await sequelize.sync({ alter: true });
    console.log('DB synced.');
    // bulk insert
    await Recipe.bulkCreate(clean, { validate: true });
    console.log('Inserted', clean.length, 'records.');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

load();
