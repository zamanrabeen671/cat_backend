'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {

    const ProjectImpactedBu = sequelize.define('ProjectImpactedBu', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        projectId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'Project',
                key: 'id',
            },
        },
        impactedBuId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'BusinessUnit',
                key: 'id',
            },
        },
    },
        {
            timestamps: false,
            tableName: 'ProjectImpactedBu',
            indexes: [
                {
                    unique: true,
                    fields: ['projectId', 'impactedBuId'],
                },
            ],
        }
    );

    ProjectImpactedBu.associate = function (models) {
        models.BusinessUnit.belongsToMany(models.Project, {
            through: models.ProjectImpactedBu,
            as: 'impactedByProjects',
            foreignKey: 'impactedBuId',
        });
        models.Project.belongsToMany(models.BusinessUnit, {
            through: models.ProjectImpactedBu,
            as: 'impactedBusinessUnits',
            foreignKey: 'projectId',
        });
    }

    return ProjectImpactedBu;
};