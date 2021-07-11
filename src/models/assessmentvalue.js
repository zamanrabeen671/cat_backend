("use strict");
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    const AssessmentValue = sequelize.define("AssessmentValue", {
        nature: DataTypes.STRING,
        description: DataTypes.STRING,
        signific: DataTypes.ENUM("H", "M", "L", "N"),
        rating: DataTypes.INTEGER,
    });

    AssessmentValue.associate = function (models) {
        // define association here
    };

    return AssessmentValue;
};
