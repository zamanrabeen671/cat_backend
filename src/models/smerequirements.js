'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {

    const SmeRequirement = sequelize.define('SmeRequirement', {
        startDate: DataTypes.DATE,
        endDate: DataTypes.DATE,
        employees: DataTypes.INTEGER,
    });

    SmeRequirement.associate = function (models) {
        models.SmeRequirement.belongsTo(models.Project, { as: 'project', foreignKey: 'projectId' });
        models.Project.hasMany(models.SmeRequirement, { as: 'smeRequirements', foreignKey: 'projectId' });

        models.SmeRequirement.belongsTo(models.BusinessUnit, { as: 'businessUnit', foreignKey: 'businessUnitId' });
        models.BusinessUnit.hasMany(models.SmeRequirement, { as: 'smeRequirements', foreignKey: 'businessUnitId' });
    }

    return SmeRequirement;
};