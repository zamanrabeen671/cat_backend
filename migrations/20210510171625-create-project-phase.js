'use strict';
module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('ProjectPhases', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            name: {
                type: Sequelize.STRING
            },
            startDate: {
                allowNull: false,
                type: Sequelize.DATE
            },
            endDate: {
                allowNull: false,
                type: Sequelize.DATE
            },
            projectId: {
                allowNull: false,
                type: Sequelize.INTEGER,
                onDelete: 'RESTRICT',
                references: {
                    model: 'Projects',
                    key: "id"
                },
            },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE
            }
        });
    },
    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('ProjectPhases');
    }
};