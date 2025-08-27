const { Sequelize, DataTypes } = require("sequelize");
const dotenv = require("dotenv");
dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
  }
);

// Import models
const Product = require("./Product")(sequelize, DataTypes);
const StockIn = require("./StockIn")(sequelize, DataTypes);
const StockOut = require("./StockOut")(sequelize, DataTypes);
const Caisse = require("./Caisse")(sequelize, DataTypes);

// Associations
Product.hasMany(StockIn, { foreignKey: "productId" });
StockIn.belongsTo(Product, { foreignKey: "productId" });

Product.hasMany(StockOut, { foreignKey: "productId" });
StockOut.belongsTo(Product, { foreignKey: "productId" });

// Export
module.exports = { sequelize, Product, StockIn, StockOut, Caisse };
