"use strict";

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await Promise.all([
            queryInterface.removeConstraint(
                "AssessmentValues",
                "AssessmentValues_nature_key",
                {}
            ),
            queryInterface.changeColumn("AssessmentValues", "nature", {
                type: Sequelize.STRING,
                unique: false,
                allowNull: false,
            }),
        ]);
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.changeColumn("AssessmentValues", "nature", {
            type: Sequelize.STRING,
            unique: true,
            allowNull: false,
        });
    },
};
