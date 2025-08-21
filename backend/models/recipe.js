const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Recipe = sequelize.define('recipe', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    cuisine: { type: DataTypes.STRING(100) },
    title: { type: DataTypes.STRING(255) },
    rating: { type: DataTypes.FLOAT, allowNull: true },
    prep_time: { type: DataTypes.INTEGER, allowNull: true },
    cook_time: { type: DataTypes.INTEGER, allowNull: true },
    total_time: { type: DataTypes.INTEGER, allowNull: true },
    description: { type: DataTypes.TEXT, allowNull: true },
    nutrients: { type: DataTypes.JSON, allowNull: true },
    serves: { type: DataTypes.STRING(50), allowNull: true }
  }, {
    tableName: 'recipes'
  });

  return Recipe;
};
