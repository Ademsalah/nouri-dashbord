const express = require("express");
const router = express.Router();
const { Caisse } = require("../models");

// ✅ Get today's caisse
router.get("/today", async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];
    const caisse = await Caisse.findOne({ where: { date: today } });
    res.json({ total: caisse ? caisse.montant_total : 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
