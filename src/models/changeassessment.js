("use strict");
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    const ChangeAssessment = sequelize.define(
        "ChangeAssessment",
        {
            assessedDate: DataTypes.DATE,
            q1: DataTypes.BOOLEAN,
            q2: DataTypes.BOOLEAN,
            q3: DataTypes.INTEGER,
            q4: DataTypes.INTEGER,
        },
        {
            indexes: [
                {
                    unique: true,
                    fields: ["projectId", "businessUnitId"],
                },
            ],
        }
    );

    ChangeAssessment.associate = function (models) {
        models.ChangeAssessment.belongsTo(models.Project, {
            as: "project",
            foreignKey: "projectId",
        });
        models.Project.hasMany(models.ChangeAssessment, {
            as: "changeAssessments",
            foreignKey: "projectId",
        });
        models.ChangeAssessment.belongsTo(models.BusinessUnit, {
            as: "businessUnit",
            foreignKey: "businessUnitId",
        });
    };

    return ChangeAssessment;
};
