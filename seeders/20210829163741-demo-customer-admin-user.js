"use strict";

const bcrypt = require("bcryptjs");

module.exports = {
    up: async (queryInterface, Sequelize) => {
        /**
         * Add seed commands here.
         *
         * Example:
         * await queryInterface.bulkInsert('People', [{
         *   name: 'John Doe',
         *   isBetaMember: false
         * }], {});
         */

        const password = "123";

        await queryInterface.bulkInsert("Users", [
            {
                companyName: "Demo Company",
                location: "Bangalore",
                industry: "Demo Industry",
                isManagedService: true,
                firstName: "customer admin1",
                fullName:  "customer admin1",
                email: "customeradmin1@gordion.com",
                password: await bcrypt.hash(password, 10),
                isSuperAdmin: false,
                isCustomerAdmin: true,
                customerAdminName: "test customer",
                description: "This is the demo customer admin user",
                createdAt: new Date(),
                updatedAt: new Date(),
                status: true,
            },
        ]);

        const customerAdmin1Id = await queryInterface.rawSelect('Users', {
            where: {
                email: 'customeradmin1@gordion.com',
            },
        }, ['id']);

        if (customerAdmin1Id) {
            await queryInterface.bulkInsert("Users", [
                {
                    surname: "user1",
                    firstName: "test",
                    fullName: "test user1",
                    email: "testuser1@gordion.com",
                    password: await bcrypt.hash(password, 10),
                    isSuperAdmin: false,
                    isCustomerAdmin: false,
                    customerAdminName: null,
                    customerAdminId: customerAdmin1Id,
                    description: "This is the test user",
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    status: true,
                },
            ]);
        }
    },

    down: async (queryInterface, Sequelize) => {
        /**
         * Add commands to revert seed here.
         *
         * Example:
         * await queryInterface.bulkDelete('People', null, {});
         */
        return queryInterface.bulkDelete("Users", { email: { [Op.in]: ["customeradmin1@gordion.com", "testuser1@gordion.com"] } }, {});
    },
};
