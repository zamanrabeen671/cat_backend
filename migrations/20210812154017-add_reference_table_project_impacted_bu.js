'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('ProjectImpactedBu', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            projectId: {
                allowNull: false,
                type: Sequelize.INTEGER
            },
            impactedBuId: {
                allowNull: false,
                type: Sequelize.INTEGER
            },
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('ProjectImpactedBu');
    }
};
