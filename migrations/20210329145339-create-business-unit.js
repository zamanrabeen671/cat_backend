'use strict';
module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('BusinessUnits', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            name: {
                allowNull: false,
                type: Sequelize.STRING
            },
            geography: {
                allowNull: false,
                type: Sequelize.STRING
            },
            fte: {
                allowNull: false,
                type: Sequelize.INTEGER
            },
            description: {
                type: Sequelize.TEXT
            },
            status: {
                allowNull: false,
                type: Sequelize.BOOLEAN
            },
            geography: {
                allowNull: false,
                type: Sequelize.STRING
            },
            parentBusinessUnitId: {
                allowNull: true,
                type: Sequelize.INTEGER,
                onDelete: 'RESTRICT',
                references: {
                    model: 'BusinessUnits',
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
        },).then(function () {
            // queryInterface.createTable('parent_business_unit', {
            //     businessUnitId: {
            //         allowNull: false,
            //         type: Sequelize.INTEGER
            //     },
            //     parentBusinessUnitId: {
            //         type: Sequelize.INTEGER,
            //         references: { model: 'BusinessUnits', key: 'id' }
            //     }
            // })
        });
    },
    down: async (queryInterface, Sequelize) => {
        // await queryInterface.dropTable('parent_business_unit');
        await queryInterface.dropTable('BusinessUnits');
    }
};