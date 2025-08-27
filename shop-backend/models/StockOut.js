module.exports = (sequelize, DataTypes) => {
    const StockOut = sequelize.define("StockOut", {
      quantite: { type: DataTypes.INTEGER, allowNull: false },
      prix_vente: { type: DataTypes.FLOAT, allowNull: false },
      date: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
    });
    return StockOut;
  };
  