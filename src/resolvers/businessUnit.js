const models = require('../models');
import { paginate, paginateResults, createWhereFilter, getClientId } from "../utils/common";
import {
    ApolloError, UserInputError
} from "apollo-server";
// import UserError  from 'graphql-errors';
import { AuthenticationError } from 'apollo-server-errors'

export default {
    Query: {
        async businessUnit(root, { id }) {
            try {
                return models.BusinessUnit.findByPk(id)
            } catch (error) {
                throw new Error(error.message)
            }
        },
        async allBusinessUnits(root, { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }, { user }) {
            const default_search_fields = ["name"];
            const where_filter = createWhereFilter(filter, default_search_fields);
            const project_where_filter = where_filter && where_filter.projectId ? { id: where_filter.projectId } : null;
            delete where_filter.projectId;
            where_filter.clientId = getClientId(user);
            try {
                // models.guard.init().allow('admin').to(['view', 'edit']).on('blog').commit();
                // models.User.findByPk(1).assignRole('admin')
                const businessUnits = await models.BusinessUnit.findAndCountAll(
                    paginate({
                        where: where_filter, // conditions
                        distinct: true,
                        include: [
                            {
                                model: models.BusinessUnit,
                                as: 'parentBusinessUnit',
                                required: false
                            },
                            {
                                model: models.Project,
                                as: 'projects',
                                required: Boolean(project_where_filter),
                                where: project_where_filter,
                            },
                        ]
                    },
                        { page, perPage },
                        {
                            sortField: sortField,
                            sortOrder: sortOrder,
                        },
                    )
                );

                return paginateResults(businessUnits.rows, businessUnits.count);
            } catch (error) {
                throw new Error(error.message)
            }
        },
    },
    Mutation: {
        async createBusinessUnit(root, { name, geography, fte, description, status, parentBusinessUnitId }, { user }) {
            try {
                const loggedInUser = user;
                const businessUnit = await models.BusinessUnit.create({
                    name,
                    geography,
                    fte,
                    description,
                    status,
                    parentBusinessUnitId,
                    clientId: getClientId(loggedInUser),
                });

                return businessUnit;
            } catch (error) {
                throw new Error(error.message)
            }
        },
        async updateBusinessUnit(root, { id, name, geography, fte, description, status, parentBusinessUnitId }, context, info) {

            // validate existence of record for the provided ID
            const businessUnit = await models.BusinessUnit.findByPk(id);
            if (!businessUnit) {
                throw new UserInputError(`no record found for the id: ${id}`)
                // throw new ApolloError( "dfsgdsf",400)
                // throw new AuthenticationError('You must be logged in');;
                // // throw new UserError('Any error');
                // const validationErrors = {};
                // validationErrors.zipCode = 'This is not a valid zipcode';
                // throw new UserInputError(
                //     'Failed to get events due to validation errors',
                //     { validationErrors }
                //   );
                // throw new Error(`no record found for the id: ${id}`);
                // throw new UserInputError("dfgsdfg")
                // const error = new Error("message");
                // error["status"] = 400;
                // return error;
            }

            // throw new ApolloError(
            //     "Name for character with ID 1002 could not be fetched.",
            //     "CAN_NOT_FETCH_BY_ID",
            // );
            // throw new Error(`no record found for the id: ${id}`);





            // update the record if no error found
            try {
                await models.sequelize.transaction((tx) => {
                    return models.BusinessUnit.update({
                        name,
                        geography,
                        fte,
                        description,
                        status,
                        parentBusinessUnitId
                    }, {
                        transaction: tx,
                        where: { id: id },
                        returning: true,
                        plain: true
                    });
                })

                // get the updated record
                const businessUnit = await models.BusinessUnit.findByPk(id);

                return businessUnit;
            } catch (error) {
                throw new Error(error.message)
            }
        },
        async deleteBusinessUnit(root, { id }) {
            const businessUnit = await models.BusinessUnit.findByPk(id);
            if (!businessUnit) {
                throw new UserInputError(`no record found for the id: ${id}`)
            }
            try {
                const businessUnit = await models.BusinessUnit.destroy({ where: { id } })

                return businessUnit;
            } catch (error) {
                throw new Error(error.message)
            }
        },
    }

}