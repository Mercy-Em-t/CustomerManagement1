require('dotenv').config();
const express = require('express');
const router = require('./gateway/router');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api', router);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`SalesBrain Engine running on port ${PORT}`);
  });
}

module.exports = app;
