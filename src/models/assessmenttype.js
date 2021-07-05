("use strict");
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    const AssessmentType = sequelize.define("AssessmentType", {
        name: {
            allowNull: false,
            unique: true,
            type: DataTypes.STRING,
        },
        description: {
            allowNull: false,
            type: DataTypes.STRING,
        },
    });

    AssessmentType.associate = function (models) {
        models.AssessmentType.belongsTo(models.AssessmentSection, {
            as: "assessmentSection",
            foreignKey: "assessmentSectionId",
        });
        models.AssessmentSection.hasMany(models.AssessmentType, {
            as: "assessmentTypes",
            foreignKey: "assessmentSectionId",
        });
    };

    return AssessmentType;
};
