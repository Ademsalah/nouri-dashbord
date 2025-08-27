module.exports = (sequelize, DataTypes) => {
    const StockIn = sequelize.define("StockIn", {
      quantite: { type: DataTypes.INTEGER, allowNull: false },
      prix_achat: { type: DataTypes.FLOAT, allowNull: false },
      date: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
    });
    return StockIn;
  };
  