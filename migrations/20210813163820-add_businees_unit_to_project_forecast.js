"use strict";

module.exports = {
    up: async (queryInterface, Sequelize) => {
        // add columns with null values
        await queryInterface.addColumn("ProjectForecasts", "businessUnitId", {
            type: Sequelize.INTEGER,
            allowNull: true,
        })

        // change the values of columns with some values
        await queryInterface.sequelize.query(
            "UPDATE \"ProjectForecasts\" SET \"businessUnitId\"=1"
        )

        // alter the column to not null constraint
        await queryInterface.changeColumn("ProjectForecasts", "businessUnitId", {
            type: Sequelize.INTEGER,
            allowNull: false,
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.removeColumn("ProjectForecasts", "businessUnitId");
    },
};
