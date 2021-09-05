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

        return queryInterface.bulkInsert("Users", [
            {
                surname: "admin",
                firstName: "super",
                fullName:  "super admin",
                email: "superadmin@gordian.com",
                password: await bcrypt.hash(password, 10),
                isSuperAdmin: true,
                customerAdminName: false,
                description: "This is the demo super admin user",
                createdAt: new Date(),
                updatedAt: new Date(),
                status: true,
            },
        ]);
    },

    down: async (queryInterface, Sequelize) => {
        /**
         * Add commands to revert seed here.
         *
         * Example:
         * await queryInterface.bulkDelete('People', null, {});
         */
        return queryInterface.bulkDelete("Users", null, {});
    },
};
