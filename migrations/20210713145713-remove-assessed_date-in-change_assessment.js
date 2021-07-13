'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        return await queryInterface.removeColumn(
            'ChangeAssessments',
            'assessedDate'
        );
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.addColumn(
            'ChangeAssessments',
            'assessedDate',
            {
                type: Sequelize.DATE,
                allowNull: true,
            }
        );

        await queryInterface.sequelize.query(
            "UPDATE \"ChangeAssessments\" SET \"assessedDate\"='2021-07-13'"
        )

        await queryInterface.changeColumn("ChangeAssessments", "assessedDate", {
            type: Sequelize.DATE,
            allowNull: false,
        });
    }
};
