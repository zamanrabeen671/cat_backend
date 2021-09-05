require('dotenv').config()
const models = require('../models')
import { paginate, paginateResults, createWhereFilter, getClientId } from "../utils/common";

const getRole = async (root, { id }) => {
    try {
        const role = await models.Role.findByPk(id, {
            include: {
                model: models.Permission,
                as: 'permissions',
                required: false,
            }
        });

        return role;
    } catch (error) {
        throw new Error(error.message)
    }
}

const getAllRoles = async (root, { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }, { user }) => {
    const default_search_fields = ["name"];
    const where_filter = createWhereFilter(filter, default_search_fields);
    const loggedInUser = user;
    where_filter.clientId = getClientId(loggedInUser);

    try {
        const roles = await models.Role.findAndCountAll(
            paginate(
                {
                    where: where_filter,
                    distinct: true,
                    include: {
                        model: models.Permission,
                        as: 'permissions',
                        required: false,
                    },
                },
                { page, perPage },
                {
                    sortField: sortField,
                    sortOrder: sortOrder,
                },
            )
        );

        return paginateResults(roles.rows, roles.count);
    } catch (error) {
        throw new Error(error.message)
    }
}


const createRole = async (root, { name, description, permissions }, { user }) => {
    try {
        const loggedInUser = user;

        console.log(loggedInUser, getClientId(loggedInUser))
        const createdRole = await models.sequelize.transaction(async (t) => {

            const role = await models.Role.create({
                name,
                description,
                clientId: getClientId(loggedInUser),
            }, { transaction: t });

            await role.setPermissions(permissions, { transaction: t });

            return role;
        });

        // If the execution reaches this line, the transaction has been committed successfully
        // `result` is whatever was returned from the transaction callback (the `role`, in this case)
        return await getRole(null, { id: createdRole.id });


    } catch (error) {

        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!
        throw new Error(error.message)
    }
}

const updateRole = async (root, { id, name, description, permissions }) => {

    // validate existence of record for the provided ID
    const role = await models.Role.findByPk(id);
    if (!role) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }

    // update the record if no error found
    try {
        const updatedRole = await models.sequelize.transaction(async (t) => {

            await models.Role.update(
                {
                    name,
                    description,
                },
                {
                    transaction: t,
                    where: { id: id },
                    returning: true,
                    plain: true
                }
            );

            const role = await models.Role.findByPk(id);

            await role.setPermissions(permissions, { transaction: t });

            return role;
        });

        return await getRole(null, { id: updatedRole.id });

    } catch (error) {
        throw new Error(error.message)
    }
}

const deleteRole = async (root, { id }) => {
    const role = await models.Role.findByPk(id);
    if (!role) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }
    try {
        const role = await models.Role.destroy({ where: { id } })

        return role;
    } catch (error) {
        throw new Error(error.message)
    }
}

export default {
    Query: {
        role: getRole,
        allRoles: getAllRoles,
    },
    Mutation: {
        createRole: createRole,
        updateRole: updateRole,
        deleteRole: deleteRole
    }
}