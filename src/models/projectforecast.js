'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {

    const ProjectForecast = sequelize.define('ProjectForecast', {
        week: DataTypes.INTEGER,
        startDate: DataTypes.DATE,
        endDate: DataTypes.DATE,
        risk: DataTypes.ENUM('H', 'M', 'L'),
    });

    ProjectForecast.associate = function (models) {

        models.ProjectForecast.belongsTo(models.Project, { as: 'project', foreignKey: 'projectId' });
        models.Project.hasMany(models.ProjectForecast, { as: 'projectForecasts', foreignKey: 'projectId' });

    }

    return ProjectForecast;
};