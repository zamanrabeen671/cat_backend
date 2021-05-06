'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('RolePermission', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            roleId: {
                allowNull: false,
                type: Sequelize.INTEGER
            },
            permissionId: {
                allowNull: false,
                type: Sequelize.INTEGER
            },
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('RolePermission');
    }
};
