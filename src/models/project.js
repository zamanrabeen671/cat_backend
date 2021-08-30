'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {

    const Project = sequelize.define('Project', {
        name: DataTypes.STRING,
        projectSponsor: DataTypes.STRING,
        businessOwner: DataTypes.STRING,
        projectDriver: DataTypes.STRING,
        startDate: DataTypes.DATE,
        endDate: DataTypes.DATE,
        status: DataTypes.BOOLEAN,
    }, {
        paranoid: true
    });

    Project.associate = function (models) {

        models.Project.belongsTo(models.BusinessUnit, { as: 'businessUnit' });
        models.BusinessUnit.hasMany(models.Project, { as: 'projects', foreignKey: 'businessUnitId' });

        models.Project.belongsTo(models.User, { as: 'changeLeader', foreignKey: 'changeLeaderId' });
        models.User.hasMany(models.Project, { as: 'projects', foreignKey: 'changeLeaderId' });

        models.Project.belongsTo(models.User, { as: 'client', foreignKey: 'clientId' });
        models.User.hasMany(models.Project, { as: 'clientProjects', foreignKey: 'clientId' });

    }

    return Project;
};