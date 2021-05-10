'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        return queryInterface.addColumn(
            'Users', // table name
            'customerAdminId', // new field name
            {
                type: Sequelize.INTEGER,
                allowNull: true,
                onDelete: 'RESTRICT',
                references: {
                    model: 'Users',
                    key: "id"
                }
            },
        )
    },

    down: async (queryInterface, Sequelize) => {
        return queryInterface.removeColumn('Users', 'customerAdminId')
    }
};
