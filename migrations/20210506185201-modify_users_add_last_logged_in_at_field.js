'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        queryInterface.addColumn('Users', 'lastLoggedInAt', { type: Sequelize.DATE });
    },

    down: async (queryInterface, Sequelize) => {
        queryInterface.removeColumn('Users', 'lastLoggedInAt', { type: Sequelize.DATE });
    }
};
