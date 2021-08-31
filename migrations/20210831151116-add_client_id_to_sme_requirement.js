'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.addColumn(
            'SmeRequirements', // table name
            'clientId', // new field name
            {
                type: Sequelize.INTEGER,
                allowNull: true,
                onDelete: 'RESTRICT',
                references: {
                    model: 'Users',
                    key: "id"
                }
            },
        );

        const customerAdmin1Id = await queryInterface.rawSelect('Users', {
            where: {
                email: 'customeradmin1@gordion.com',
            },
        }, ['id']);

        if (customerAdmin1Id) {
            await queryInterface.sequelize.query(
                `UPDATE \"SmeRequirements\" SET \"clientId\"='${customerAdmin1Id}'`
            );

            queryInterface.changeColumn('SmeRequirements', // table name
                'clientId', // new field name
                {
                    type: Sequelize.INTEGER,
                    allowNull: false,
                    onDelete: 'RESTRICT',
                    references: {
                        model: 'Users',
                        key: "id"
                    }
                }
            );
        }
    },

    down: async (queryInterface, Sequelize) => {
        return queryInterface.removeColumn('SmeRequirements', 'clientId')
    }
};
