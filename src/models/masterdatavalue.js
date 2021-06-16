'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {

    const MasterDataValue = sequelize.define('MasterDataValue', {
        name: DataTypes.STRING,
        description: DataTypes.STRING,
    });

    MasterDataValue.associate = function (models) {
        models.MasterDataValue.belongsTo(models.MasterData, { as: 'masterData', foreignKey: 'masterDataId' })
        models.MasterData.hasMany(models.MasterDataValue, { as: 'masterDataValues', foreignKey: 'masterDataId' })
    }

    return MasterDataValue;
};