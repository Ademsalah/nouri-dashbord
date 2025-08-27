const express = require("express");
const router = express.Router();
const { Product } = require("../models");

// ✅ Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Add new product
router.post("/", async (req, res) => {
  try {
    const { name, prix_achat, prix_vente, quantite_stock } = req.body;
    const product = await Product.create({ name, prix_achat, prix_vente, quantite_stock });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
