const express = require('express');
require('dotenv').config();

const app = express();




app.listen(process.env.PORT, () => {
  console.log(`Fork & Flame is running at http://localhost:${process.env.PORT}`);
});
