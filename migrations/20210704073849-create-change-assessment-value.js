"use strict";
module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable("ChangeAssessmentValues", {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            changeAssessmentId: {
                allowNull: false,
                type: Sequelize.INTEGER,
                onDelete: "RESTRICT",
                references: {
                    model: "ChangeAssessments",
                    key: "id",
                },
            },
            assessmentSectionId: {
                allowNull: false,
                type: Sequelize.INTEGER,
                onDelete: "RESTRICT",
                references: {
                    model: "AssessmentSections",
                    key: "id",
                },
            },
            assessmentTypeId: {
                allowNull: false,
                type: Sequelize.INTEGER,
                onDelete: "RESTRICT",
                references: {
                    model: "AssessmentTypes",
                    key: "id",
                },
            },
            assessmentSubTypeId: {
                allowNull: false,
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
    },
    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable("ChangeAssessmentValues");
    },
};
