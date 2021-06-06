const models = require('../models')
import { paginate, paginateResults, createWhereFilter } from "../utils/common";
require('dotenv').config()


const getPermission = async (root, { id }) => {
    try {
        return models.Permission.findByPk(id)
    } catch (error) {
        throw new Error(error.message)
    }
}

const getAllPermissions = async (root, { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }) => {
    const default_search_fields = ["name"];
    const where_filter = createWhereFilter(filter, default_search_fields);

    try {
        const permissions = await models.Permission.findAndCountAll(
            paginate(
                {
                    where: where_filter
                },
                { page, perPage },
                {
                    sortField: sortField,
                    sortOrder: sortOrder,
                },
            )
        );

        return paginateResults(permissions.rows, permissions.count);
    } catch (error) {
        throw new Error(error.message)
    }
}

const createPermission = async (root, { name, description, resource, action }) => {
    const allow = true;

    try {
        const permission = await models.Permission.create({
            name,
            description,
            resource,
            action,
            allow,
        });

        return permission;
    } catch (error) {
        throw new Error(error.message)
    }
}

const updatePermission = async (root, { id, name, description, resource, action }) => {
    const allow = true;

    // validate existence of record for the provided ID
    const permission = await models.Permission.findByPk(id);
    if (!permission) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }

    // update the record if no error found
    try {
        await models.sequelize.transaction((tx) => {
            return models.Permission.update({
                name,
                description,
                resource,
                action,
                allow,
            }, {
                transaction: tx,
                where: { id: id },
                returning: true,
                plain: true
            });
        })

        // get the updated record
        const permission = await models.Permission.findByPk(id);

        return permission;
    } catch (error) {
        throw new Error(error.message)
    }
}

const deletePermission = async (root, { id }) => {
    const permission = await models.Permission.findByPk(id);
    if (!role) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }
    try {
        const permission = await models.Permission.destroy({ where: { id } })

        return permission;
    } catch (error) {
        throw new Error(error.message)
    }
}

export default {
    Query: {
        permission: getPermission,
        allPermissions: getAllPermissions,
    },
    Mutation: {
        createPermission: createPermission,
        updatePermission: updatePermission,
        deletePermission: deletePermission,
    }

}