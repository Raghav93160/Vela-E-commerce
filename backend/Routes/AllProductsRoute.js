const express = require("express");
const router = express.Router();
const upload = require("../Middleware/uploads");

const { createProduct, getProducts, updateProduct } = require("../Controllers/AllProductsController");

// Single image upload
router.post("/create", upload.single("image"), createProduct);

// Category-wise products
router.get("/getProducts", getProducts);
router.put("/update/:id", upload.single("image"), updateProduct);


module.exports = router;
