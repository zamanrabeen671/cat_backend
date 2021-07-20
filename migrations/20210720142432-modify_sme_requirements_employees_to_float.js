'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        queryInterface.changeColumn("SmeRequirements", "employees", {
            allowNull: false,
            type: Sequelize.FLOAT
        })
    },

    down: async (queryInterface, Sequelize) => {
        queryInterface.changeColumn("SmeRequirements", "employees", {
            allowNull: false,
            type: Sequelize.INTEGER
        })
    }
};
