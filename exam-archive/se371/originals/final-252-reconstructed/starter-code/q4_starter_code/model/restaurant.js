const db = require("../config/database");
const { DataTypes } = require('sequelize');

const Restaurant = db.sequelize.define('Restaurant', {
  // Question 4 (Part 2): Add the field definitions here
  //   - name              (STRING, allowNull: false)
  //   - cuisine           (STRING)
  //   - location          (STRING)
  //   - rating            (INTEGER, validate { min: 1, max: 5 } — optional)
  //   - price_per_person  (INTEGER)


});

db.sequelize.sync({ alter: true });

module.exports = { Restaurant };
