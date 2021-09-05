'use strict';


const masterData = [
    {
        "name": "Project",
        "type": "Project",
        "category": "Drivers",
        "nameDescription": "description created by DB seeding",
        "categoryDescription": "description created by DB seeding",
        "masterDataValues": [
            {
                "name": "Strategic",
                "description": "description created by DB seeding",
            },
            {
                "name": "Division",
                "description": "description created by DB seeding",
            },
            {
                "name": "Compliance",
                "description": "description created by DB seeding",
            },
            {
                "name": "Legal",
                "description": "description created by DB seeding",
            },
        ]
    },
    {
        "name": "Project",
        "type": "Project",
        "category": "Phase",
        "nameDescription": "description created by DB seeding",
        "categoryDescription": "description created by DB seeding",
        "masterDataValues": [
            {
                "name": "Strategic",
                "description": "description created by DB seeding",
            },
            {
                "name": "Division",
                "description": "description created by DB seeding",
            },
            {
                "name": "Compliance",
                "description": "description created by DB seeding",
            },
            {
                "name": "Legal",
                "description": "description created by DB seeding",
            },
        ]
    },
];

module.exports = {
    up: async (queryInterface, Sequelize) => {
        let dataId = 0;
        let masterDataRows = [];
        let masterDataValuesRows = [];

        if (masterData && masterData.length) {
            // insert assessment sections
            masterDataRows.push(...masterData.map(data => ({
                name: data.name,
                type: data.type,
                category: data.category,
                nameDescription: data.nameDescription,
                categoryDescription: data.categoryDescription,
                createdAt: new Date(),
                updatedAt: new Date(),
            })))
            // await queryInterface.bulkInsert("MasterData", masterData.map(data => ({
            //     name: data.name,
            //     type: data.type,
            //     category: data.category,
            //     nameDescription: data.nameDescription,
            //     categoryDescription: data.categoryDescription,
            //     createdAt: new Date(),
            //     updatedAt: new Date(),
            // })));

            masterData.forEach((data, dataIndex) => {
                if (data.masterDataValues && data.masterDataValues.length) {
                    dataId++;
                    masterDataValuesRows.push(...data.masterDataValues.map(masterDataValue => ({
                        name: masterDataValue.name,
                        description: masterDataValue.description,
                        masterDataId: dataId,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    })))
                    // await queryInterface.bulkInsert("MasterDataValues", data.masterDataValues.map(masterDataValue => ({
                    //     name: masterDataValue.name,
                    //     description: masterDataValue.description,
                    //     masterDataId: dataId,
                    //     createdAt: new Date(),
                    //     updatedAt: new Date(),
                    // })));
                }
            });
        }

        await queryInterface.bulkInsert("MasterData", masterDataRows);
        await queryInterface.bulkInsert("MasterDataValues", masterDataValuesRows);
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.bulkDelete("MasterDataValues", null, {
            truncate: true,
            cascade: true,
            restartIdentity: true,
        });
        await queryInterface.bulkDelete("MasterData", null, {
            truncate: true,
            cascade: true,
            restartIdentity: true,
        });

        queryInterface.sequelize.transaction(function (t) {
            var options = { raw: true, transaction: t }

            queryInterface.sequelize
                .query('ALTER SEQUENCE \"MasterData_id_seq\" RESTART WITH 1', null, options)

            queryInterface.sequelize
                .query('ALTER SEQUENCE \"MasterDataValues_id_seq\" RESTART WITH 1', null, options)
        })
    }
};
