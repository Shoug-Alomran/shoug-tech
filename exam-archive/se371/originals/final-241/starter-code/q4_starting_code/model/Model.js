const db = require("../config/database_local");
const { DataTypes } = require('sequelize');

const Trip = db.sequelize.define('Trip', {
 // Question 1: Add the model definition
 
});

db.sequelize.sync({ alter: true});

module.exports = { Trip };