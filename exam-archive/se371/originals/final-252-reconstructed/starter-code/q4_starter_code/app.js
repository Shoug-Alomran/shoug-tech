require('dotenv').config();
const { Op } = require('sequelize');

const db = require("./config/database");

const express = require("express");
const bodyParser = require('body-parser');

const app = express();

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static("public"));

// Question 4: import the Restaurant model


// Serve the static index.html (the form page) at the root
app.get('/', (request, response) => {
  response.sendFile('./public/pages/index.html', { root: __dirname });
});


// Part 3: Insert a new Restaurant
//   Route:  POST /api/restaurant/insert/
//   Reads:  name, cuisine, location, rating, price_per_person  (from req.body)
//   Action: build + save a new Restaurant
//   Response: redirect back to "/" on success and on failure
app.post('/api/restaurant/insert/', async (request, response) => {

});


// Part 4: Find the BEST DEAL by cuisine + budget
//   Route:  GET /api/restaurant/best-deal/
//   Reads:  cuisine, budget  (from req.query — the form uses GET so the values are in the query string)
//   Action: find restaurants whose cuisine matches AND whose price_per_person <= budget
//   Response: respond with res.json({ best: <the cheapest match>, count: <number of matches> })
app.get('/api/restaurant/best-deal/', async (request, response) => {

});


app.listen(process.env.PORT, async () => {
  await db.connectToDB();
  console.log(`Server is listening at http://localhost:${process.env.PORT}`);
});
