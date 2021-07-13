"use strict";
module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable("ChangeAssessments", {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            projectId: {
                allowNull: false,
                type: Sequelize.INTEGER,
                onDelete: "RESTRICT",
                references: {
                    model: "Projects",
                    key: "id",
                },
            },
            businessUnitId: {
                allowNull: false,
                type: Sequelize.INTEGER,
                onDelete: "RESTRICT",
                references: {
                    model: "BusinessUnits",
                    key: "id",
                },
            },
            assessedDate: {
                allowNull: false,
                type: Sequelize.DATE,
            },
            q1: {
                allowNull: false,
                type: Sequelize.BOOLEAN,
                comment:
                    "Have you budgeted for change management resourcing in your Business Case?",
            },
            q2: {
                allowNull: false,
                type: Sequelize.BOOLEAN,
                comment:
                    "Did the results of the Change Assessment roughly align to the Change Management resource estimates in your Business Case?",
            },
            q3: {
                allowNull: false,
                type: Sequelize.INTEGER,
                comment:
                    "What is your Change Management budget for resourcing? (Express in FTE)",
            },
            q4: {
                allowNull: false,
                type: Sequelize.INTEGER,
                comment:
                    "Total dollars to be allocated in Business Case for Change Management (salary and non-salary costs, including Communications)",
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
        await queryInterface.dropTable("ChangeAssessments");
    },
};
