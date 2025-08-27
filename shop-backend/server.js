const express = require("express");
const cors = require("cors");
const { sequelize } = require("./models");

const stockRoutes = require("./routes/stock");
const caisseRoutes = require("./routes/caisse");
const productRoutes = require("./routes/products");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/stock", stockRoutes);
app.use("/caisse", caisseRoutes);
app.use("/products", productRoutes);

sequelize.sync({ alter: true }).then(() => {
  console.log("Database synced");
  app.listen(3000, () => console.log("Server running on port 3000"));
});
