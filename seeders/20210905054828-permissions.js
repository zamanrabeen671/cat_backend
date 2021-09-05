'use strict';


const permissions = [
    {

        "name": "Add / Edit / Delete User",
        "description": null,
        "resource": "User",
        "action": [
            "view",
            "edit",
            "create",
            "delete"
        ],
        "allow": true
    },
    {

        "name": "Add / Edit / Delete Project",
        "description": "all projects",
        "resource": "Project",
        "action": [
            "edit",
            "delete",
            "view",
            "create"
        ],
        "allow": true
    },
    {

        "name": "Add Customer",
        "description": null,
        "resource": "Customer",
        "action": [
            "create",
            "view"
        ],
        "allow": true
    },
    {

        "name": "Create User",
        "description": null,
        "resource": "User",
        "action": [
            "create",
            "view"
        ],
        "allow": true
    },
    {

        "name": "Assign Projects to User",
        "description": null,
        "resource": "UserProject",
        "action": [
            "create",
            "view"
        ],
        "allow": true
    },
    {

        "name": "Assign Role",
        "description": null,
        "resource": "UserRole",
        "action": [
            "create",
            "view"
        ],
        "allow": true
    },
    {

        "name": "Add / Edit / Delete Impact Assessments - All Projects",
        "description": "Add/edit/delete change impact assessments & change heat map \n(all projects)",
        "resource": "ImpactAssessment",
        "action": [
            "create",
            "view",
            "edit",
            "delete"
        ],
        "allow": true
    },
    {

        "name": "Add / Edit / Delete Impact Assessments - Nominated Projects",
        "description": "Add/edit/delete change impact assessments & change heat map \n(nominated projects only)",
        "resource": "ImpactAssessments",
        "action": [
            "create",
            "view",
            "edit",
            "delete"
        ],
        "allow": true
    },
    {

        "name": "Add / Edit Report - All Projects",
        "description": null,
        "resource": "Report",
        "action": [
            "create",
            "view",
            "edit"
        ],
        "allow": true
    },
    {

        "name": "Add / Edit Report - Nominated Projects",
        "description": null,
        "resource": "Report",
        "action": [
            "create",
            "edit",
            "view"
        ],
        "allow": true
    },
    {

        "name": "View Impact Assessments - All Projects",
        "description": "Read only change impact assessments & change heat map \n(all projects)",
        "resource": "ImpactAssement",
        "action": [
            "view"
        ],
        "allow": true
    },
    {

        "name": "View Impact Assessments - Nominated Projects",
        "description": "Read only change impact assessments & change heat map \n(nominated projects only)",
        "resource": "ImpactAssessment",
        "action": [
            "view"
        ],
        "allow": true
    },
    {

        "name": "View Report - All Projects",
        "description": "Read only Reports\n(all projects)",
        "resource": "Report",
        "action": [
            "view"
        ],
        "allow": true
    }
];

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.bulkInsert('Permissions', permissions.map(permission => ({
            name: permission.name,
            description: permission.description,
            resource: permission.resource,
            action: JSON.stringify(permission.action),
            allow: permission.allow,
            createdAt: new Date(),
            updatedAt: new Date(),
        })), {});
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.bulkDelete("Permissions", null, {
            truncate: true,
            cascade: true,
            restartIdentity: true,
        });

        queryInterface.sequelize.transaction(function (t) {
            var options = { raw: true, transaction: t }

            queryInterface.sequelize
                .query('ALTER SEQUENCE \"Permissions_id_seq\" RESTART WITH 1', null, options)
        })
    }
};
