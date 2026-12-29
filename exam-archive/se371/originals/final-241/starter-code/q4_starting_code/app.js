const express = require('express');
const bodyParser = require('body-parser');

require('dotenv').config();

const db = require("./config/database_aiven");
// Question 1: Import the model


const app = express();
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json())

app.set("view engine", "ejs");

// Route handlers

app.get("/manage_trips/", (request, response) => {
  // Render the page

});


// Add a trip then re-render the page
app.post("/api/trips/v1", (request, response) => {

});

// Search for a trip by name then update it
app.post("/api/trips/v1/update", (request, response) => {
  
});


//

app.use((request, response) => {
  response.status(404).render('404');
});

app.listen(process.env.PORT, async () => {
  await db.connectToDB();
  console.log(`Server is listening at http://localhost:${process.env.PORT}`);
});


