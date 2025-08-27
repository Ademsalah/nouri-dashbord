const express = require("express");
const router = express.Router();
const { Product, StockIn, StockOut, Caisse } = require("../models");
const { Op } = require("sequelize");

// ✅ Add stock (purchase)
router.post("/in", async (req, res) => {
  try {
    const { productId, quantite, prix_achat } = req.body;

    const product = await Product.findByPk(productId);
    if (!product) return res.status(404).json({ error: "Produit non trouvé" });

    // Save stock entry
    await StockIn.create({ productId, quantite, prix_achat });

    // Update stock
    product.quantite_stock += quantite;
    await product.save();

    res.json({ message: "Stock ajouté avec succès", product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Sell product (stock out + caisse update)
router.post("/out", async (req, res) => {
  try {
    const { productId, quantite, prix_vente } = req.body;

    const product = await Product.findByPk(productId);
    if (!product) return res.status(404).json({ error: "Produit non trouvé" });

    if (product.quantite_stock < quantite) {
      return res.status(400).json({ error: "Stock insuffisant" });
    }

    // Save stock out
    await StockOut.create({ productId, quantite, prix_vente });

    // Update stock
    product.quantite_stock -= quantite;
    await product.save();

    // Update caisse
    const montant = quantite * prix_vente;
    const today = new Date().toISOString().split("T")[0];
    let caisse = await Caisse.findOne({ where: { date: today } });

    if (caisse) {
      caisse.montant_total += montant;
      await caisse.save();
    } else {
      caisse = await Caisse.create({ montant_total: montant, date: today });
    }

    res.json({ message: "Vente enregistrée", product, caisse });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
