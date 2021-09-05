'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('AssessmentValueMappings');
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.createTable("AssessmentValueMappings", {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            assessmentSectionId: {
                allowNull: true,
                type: Sequelize.INTEGER,
                onDelete: "RESTRICT",
                references: {
                    model: "AssessmentSections",
                    key: "id",
                },
            },
            assessmentTypeId: {
                allowNull: true,
                type: Sequelize.INTEGER,
                onDelete: "RESTRICT",
                references: {
                    model: "AssessmentSubTypes",
                    key: "id",
                },
            },
            assessmentSubTypeId: {
                allowNull: true,
                type: Sequelize.INTEGER,
                onDelete: "RESTRICT",
                references: {
                    model: "AssessmentSubTypes",
                    key: "id",
                },
            },
            assessmentValueId: {
                allowNull: false,
                type: Sequelize.INTEGER,
                onDelete: "RESTRICT",
                references: {
                    model: "AssessmentValues",
                    key: "id",
                },
            },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE,
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE,
            },
        });
    }
};
