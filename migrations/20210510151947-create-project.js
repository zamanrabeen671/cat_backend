'use strict';
module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('Projects', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            name: {
                type: Sequelize.STRING
            },
            businessUnitId: {
                allowNull: false,
                type: Sequelize.INTEGER,
                onDelete: 'RESTRICT',
                references: {
                    model: 'BusinessUnits',
                    key: "id"
                },
            },
            projectSponsor: {
                type: Sequelize.STRING
            },
            businessOwner: {
                type: Sequelize.STRING
            },
            projectDriver: {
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
            changeLeaderId: {
                allowNull: false,
                type: Sequelize.INTEGER,
                onDelete: 'RESTRICT',
                references: {
                    model: 'Users',
                    key: "id"
                },
            },
            status: {
                allowNull: false,
                type: Sequelize.BOOLEAN
            },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE
            },
            deletedAt: {
                type: Sequelize.DATE
            },
        });
    },
    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('Projects');
    }
};