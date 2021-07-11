"use strict";
module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable("AssessmentSubTypes", {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            name: {
                allowNull: false,
                type: Sequelize.STRING,
            },
            description: {
                allowNull: false,
                type: Sequelize.STRING,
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
                    model: "AssessmentTypes",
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
        await queryInterface.dropTable("AssessmentSubTypes");
    },
};
