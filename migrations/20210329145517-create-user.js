'use strict';
module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('Users', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            surname: {
                type: Sequelize.STRING
            },
            firstName: {
                type: Sequelize.STRING
            },
            fullName: {
                type: Sequelize.STRING
            },
            email: {
                type: Sequelize.STRING,
                unique: true,
            },
            password: {
                type: Sequelize.STRING
            },
            companyName: {
                type: Sequelize.TEXT
            },
            location: {
                type: Sequelize.TEXT
            },
            isManagedService: {
                type: Sequelize.BOOLEAN
            },
            isCustomerAdmin: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: false
            },
            isSuperAdmin: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: false
            },
            customerAdminName: {
                type: Sequelize.TEXT
            },
            industry: {
                type: Sequelize.TEXT
            },
            description: {
                type: Sequelize.TEXT
            },
            status: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
            },
            businessUnitId: {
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
            },
        });
    },
    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('Users');
    }
};