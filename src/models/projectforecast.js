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
        models.ProjectForecast.belongsTo(models.BusinessUnit, { as: 'businessUnit', foreignKey: 'businessUnitId' });
        models.Project.hasMany(models.ProjectForecast, { as: 'projectForecasts', foreignKey: 'projectId' });
        models.BusinessUnit.hasMany(models.ProjectForecast, { as: 'forecasts', foreignKey: 'businessUnitId' });

        models.ProjectForecast.belongsTo(models.User, { as: 'client', foreignKey: 'clientId' });
        models.User.hasMany(models.ProjectForecast, { as: 'clientProjectForecasts', foreignKey: 'clientId' });

    }

    return ProjectForecast;
};