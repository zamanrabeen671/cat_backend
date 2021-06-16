"use strict";

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await Promise.all([
            queryInterface.removeConstraint(
                "MasterData",
                "MasterData_name_key",
                {}
            ),
            queryInterface.changeColumn("MasterData", "name", {
                type: Sequelize.STRING,
                unique: false,
                allowNull: false,
            }),
        ]);
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.changeColumn("MasterData", "name", {
            type: Sequelize.STRING,
            unique: true,
            allowNull: true,
        });
    },
};
