'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {

    const ProjectPhase = sequelize.define('ProjectPhase', {
        name: DataTypes.STRING,
        startDate: DataTypes.DATE,
        endDate: DataTypes.DATE,
    });

    ProjectPhase.associate = function (models) {

        models.ProjectPhase.belongsTo(models.Project, { as: 'project', foreignKey: 'projectId' });
        models.Project.hasMany(models.ProjectPhase, { as: 'projectPhases', foreignKey: 'projectId' });

    }

    return ProjectPhase;
};