("use strict");
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    const AssessmentValue = sequelize.define("AssessmentValue", {
        impactNature: DataTypes.STRING,
        description: DataTypes.STRING,
        significance: DataTypes.ENUM("H", "M", "L", "N"),
        rating: DataTypes.INTEGER,
    });

    AssessmentValue.associate = function (models) {
        // define association here
    };

    return AssessmentValue;
};
