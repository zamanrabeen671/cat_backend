("use strict");
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    const AssessmentSection = sequelize.define("AssessmentSection", {
        name: {
            allowNull: false,
            unique: true,
            type: DataTypes.STRING,
        },
    });

    AssessmentSection.associate = function (models) {
        // define association here
    };

    return AssessmentSection;
};
