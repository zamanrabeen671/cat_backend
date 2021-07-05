("use strict");
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    const AssessmentSubType = sequelize.define("AssessmentSubType", {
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

    AssessmentSubType.associate = function (models) {
        models.AssessmentSubType.belongsTo(models.AssessmentType, {
            as: "assessmentType",
        });
    };

    return AssessmentSubType;
};
