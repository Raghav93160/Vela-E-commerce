const express = require('express');
const app = express();
const port = 3000;
require('./db');
const cors = require("cors");

// ✅ CORS Setup (React allowed)
app.use(
  cors({
    origin: [
      "http://localhost:5173"
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Public Folder
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/products", require("./Routes/AllProductsRoute"));

app.get('/', (req, res) => res.send('Hello World!'));

app.listen(port, () =>
  console.log(`Example app listening on port ${port}!`)
);
