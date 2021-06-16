"use strict";

module.exports = {
    up: async (queryInterface, Sequelize) => {
        // add columns with null values
        await Promise.all([
            queryInterface.addColumn("MasterData", "category", {
                type: Sequelize.STRING,
            }),
            queryInterface.addColumn("MasterData", "nameDescription", {
                type: Sequelize.STRING,
            }),
            queryInterface.addColumn("MasterData", "categoryDescription", {
                type: Sequelize.STRING,
            }),
            queryInterface.addColumn("MasterDataValues", "description", {
                type: Sequelize.STRING,
            }),
        ]);

        // change the values of columns with some values
        await Promise.all([
            queryInterface.sequelize.query(
                "UPDATE \"MasterData\" SET category='test category', \"nameDescription\"='description created by migrations',  \"categoryDescription\"='description created by migrations'"
            ),
            queryInterface.sequelize.query(
                "UPDATE \"MasterDataValues\" SET description='description created by migrations'"
            ),
        ]);

        // alter the column to not null constraint
        await Promise.all([
            queryInterface.changeColumn("MasterData", "category", {
                type: Sequelize.STRING,
                allowNull: false,
            }),
            queryInterface.changeColumn("MasterData", "nameDescription", {
                type: Sequelize.STRING,
                allowNull: false,
            }),
            queryInterface.changeColumn("MasterData", "categoryDescription", {
                type: Sequelize.STRING,
                allowNull: false,
            }),
            queryInterface.changeColumn("MasterDataValues", "description", {
                type: Sequelize.STRING,
                allowNull: false,
            }),
        ]);
    },

    down: async (queryInterface, Sequelize) => {
        await Promise.all([
            queryInterface.removeColumn("MasterData", "category"),
            queryInterface.removeColumn("MasterData", "nameDescription"),
            queryInterface.removeColumn("MasterData", "categoryDescription"),
            queryInterface.removeColumn("MasterDataValues", "description"),
        ]);
    },
};
