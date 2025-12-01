const Product = require("../Models/AllProducts");

// function → clean number (₹, %, characters sab hata deta hai)
const cleanNumber = (value) => {
  if (!value) return 0;
  return Number(String(value).replace(/[^0-9.]/g, ""));
};

exports.createProduct = async (req, res) => {
  try {
    const { name, price, description, originalPrice, discount, category } = req.body;

    const newProduct = await Product.create({
      name,
      description,
      category,
      price: cleanNumber(price),
      originalPrice: cleanNumber(originalPrice),
      discount: cleanNumber(discount),

      image: req.file ? req.file.filename : null,
    });

    res.status(201).json({
      message: "Product created successfully",
      product: newProduct,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.getProductsByCategory = async (req, res) => {
  try {
    const category = req.params.category;

    const products = await Product.find({ category });

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const { name, price, description, originalPrice, discount, category } = req.body;

    // Build update object
    const updateData = {
      name,
      description,
      category,
      price: cleanNumber(price),
      originalPrice: cleanNumber(originalPrice),
      discount: cleanNumber(discount),
    };

    // If new image is uploaded, add it
    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      updateData,
      { new: true, runValidators: true } // return updated doc
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

