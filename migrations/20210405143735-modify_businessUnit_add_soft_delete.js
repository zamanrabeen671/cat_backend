'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        queryInterface.addColumn('BusinessUnits', 'deletedAt', { type: Sequelize.DATE });
    },

    down: async (queryInterface, Sequelize) => {
        queryInterface.removeColumn('BusinessUnits', 'deletedAt', { type: Sequelize.DATE });
    }
};
