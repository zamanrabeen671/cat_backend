'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {

    const Milestone = sequelize.define('Milestone', {
        name: DataTypes.STRING,
        projectPhase: DataTypes.STRING,
        startDate: DataTypes.DATE,
        endDate: DataTypes.DATE,
    }, {
        paranoid: true
    });

    Milestone.associate = function (models) {
        models.Milestone.belongsTo(models.Project, { as: 'project', foreignKey: 'projectId' })
        models.MasterData.hasMany(models.MasterDataValue, { as: 'milestones', foreignKey: 'projectId' })
    }

    return Milestone;
};