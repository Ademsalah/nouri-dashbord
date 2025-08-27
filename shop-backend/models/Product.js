module.exports = (sequelize, DataTypes) => {
    const Product = sequelize.define("Product", {
      name: { type: DataTypes.STRING, allowNull: false },
      prix_achat: { type: DataTypes.FLOAT, allowNull: false },
      prix_vente: { type: DataTypes.FLOAT, allowNull: false },
      quantite_stock: { type: DataTypes.INTEGER, defaultValue: 0 },
    });
    return Product;
  };
  