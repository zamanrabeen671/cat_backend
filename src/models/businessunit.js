'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {

    const BusinessUnit = sequelize.define('BusinessUnit', {
        name: DataTypes.STRING,
        geography: DataTypes.STRING,
        fte: DataTypes.INTEGER,
        description: DataTypes.TEXT,
        status: DataTypes.BOOLEAN
    }, {
        paranoid: true
    });

    BusinessUnit.associate = function (models) {
        models.BusinessUnit.belongsTo(models.BusinessUnit, { as: 'parentBusinessUnit', foreignKey: 'parentBusinessUnitId' })

        models.BusinessUnit.belongsTo(models.User, { as: 'client', foreignKey: 'clientId' });
        models.User.hasMany(models.BusinessUnit, { as: 'clientBusinessUnits', foreignKey: 'clientId' });
    }

    return BusinessUnit;
};