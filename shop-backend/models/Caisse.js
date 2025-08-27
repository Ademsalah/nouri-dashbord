module.exports = (sequelize, DataTypes) => {
    const Caisse = sequelize.define("Caisse", {
      montant_total: { type: DataTypes.FLOAT, defaultValue: 0 },
      date: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
    });
    return Caisse;
  };
  