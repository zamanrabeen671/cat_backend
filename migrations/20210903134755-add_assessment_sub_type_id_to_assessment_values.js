"use strict";

module.exports = {
    up: async (queryInterface, Sequelize) => {
        // add columns with null values
        await queryInterface.addColumn("AssessmentValues", "assessmentSubTypeId", {
            type: Sequelize.INTEGER,
            allowNull: true,
            references: {
                model: 'AssessmentSubTypes',
                key: "id"
            }
        })

        // change the values of columns with some values
        await queryInterface.sequelize.query(
            "UPDATE \"AssessmentValues\" SET \"assessmentSubTypeId\"=1"
        )

        // alter the column to not null constraint
        await queryInterface.changeColumn("AssessmentValues", "assessmentSubTypeId", {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'AssessmentSubTypes',
                key: "id"
            }
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.removeColumn("AssessmentValues", "assessmentSubTypeId");
    },
};
