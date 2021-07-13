("use strict");
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    const ChangeAssessmentValue = sequelize.define("ChangeAssessmentValue");

    ChangeAssessmentValue.associate = function (models) {
        models.ChangeAssessmentValue.belongsTo(models.ChangeAssessment, {
            as: "changeAssessment",
            foreignKey: "changeAssessmentId",
        });
        models.ChangeAssessmentValue.belongsTo(models.AssessmentSection, {
            as: "assessmentSection",
            foreignKey: "assessmentSectionId",
        });
        models.ChangeAssessmentValue.belongsTo(models.AssessmentType, {
            as: "assessmentType",
            foreignKey: "assessmentTypeId",
        });
        models.ChangeAssessmentValue.belongsTo(models.AssessmentSubType, {
            as: "assessmentSubType",
            foreignKey: "assessmentSubTypeId",
        });
        models.ChangeAssessmentValue.belongsTo(models.AssessmentValue, {
            as: "assessmentValue",
            foreignKey: "assessmentValueId",
        });

        models.ChangeAssessment.hasMany(models.ChangeAssessmentValue, {
            as: "changeAssessmentValues",
            foreignKey: "changeAssessmentId",
        });
        models.AssessmentSection.hasMany(models.ChangeAssessmentValue, {
            as: "changeAssessmentValues",
            foreignKey: "assessmentValueId",
        });
        models.AssessmentType.hasMany(models.ChangeAssessmentValue, {
            as: "changeAssessmentValues",
            foreignKey: "assessmentValueId",
        });
        models.AssessmentSubType.hasMany(models.ChangeAssessmentValue, {
            as: "changeAssessmentValues",
            foreignKey: "assessmentValueId",
        });
        models.AssessmentValue.hasMany(models.ChangeAssessmentValue, {
            as: "changeAssessmentValues",
            foreignKey: "changeAssessmentId",
        });
    };

    return ChangeAssessmentValue;
};
