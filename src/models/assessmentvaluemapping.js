("use strict");
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    const AssessmentValueMapping = sequelize.define(
        "AssessmentValueMapping",
        {},
        {
            indexes: [
                {
                    unique: true,
                    fields: ["assessmentSubTypeId", "assessmentValueId"],
                },
            ],
        }
    );

    AssessmentValueMapping.associate = function (models) {
        models.AssessmentType.belongsToMany(models.AssessmentValue, {
            through: models.AssessmentValueMapping,
            as: "assessmentValues",
            foreignKey: "assessmentTypeId",
        });
        models.AssessmentValue.belongsToMany(models.AssessmentType, {
            through: models.AssessmentValueMapping,
            as: "assessmentTypes",
            foreignKey: "assessmentValueId",
        });
        models.AssessmentValue.belongsToMany(models.AssessmentSubType, {
            through: models.AssessmentValueMapping,
            as: "assessmentSubTypes",
            foreignKey: "assessmentValueId",
        });
        models.AssessmentSubType.belongsToMany(models.AssessmentValue, {
            through: models.AssessmentValueMapping,
            as: "assessmentValues",
            foreignKey: "assessmentSubTypeId",
        });
        models.AssessmentValue.belongsToMany(models.AssessmentSection, {
            through: models.AssessmentValueMapping,
            as: "assessmentSections",
            foreignKey: "assessmentValueId",
        });
        models.AssessmentSection.belongsToMany(models.AssessmentValue, {
            through: models.AssessmentValueMapping,
            as: "assessmentValues",
            foreignKey: "assessmentSectionId",
        });
    };

    return AssessmentValueMapping;
};
