require("dotenv").config();
const models = require("../models");
import { paginate, paginateResults, createWhereFilter, getClientId } from "../utils/common";
import _ from "lodash";
import { UserInputError } from "apollo-server";

const getSmeRequirement = async (root, { id }) => {
    try {
        const smeRequirement = await models.SmeRequirement.findByPk(id, {
            include: [
                {
                    model: models.Project,
                    as: "project",
                    // required: false,
                },
                {
                    model: models.BusinessUnit,
                    as: "businessUnit",
                    // required: false,
                },
            ],
        });

        return smeRequirement;
    } catch (error) {
        throw new Error(error.message);
    }
};

const getMonthlySmeRequirements = async (root, { startDate, projectId, months = 6 }, { user }) => {
    try {
        // const where_filter = createWhereFilter({ projectId });

        // const monthlySmeRequirements = await models.SmeRequirement.findAndCountAll(
        //     paginate(
        //         {
        //             // distinct: true,
        //             group: [
        //                 models.sequelize.col('project.id'),
        //                 models.sequelize.col('businessUnit.id'),
        //                 models.sequelize.fn('date_part', 'month', models.sequelize.col('SmeRequirement.createdAt'))
        //             ],
        //             attributes: [
        //                 models.sequelize.col('project.id'),
        //                 models.sequelize.col('businessUnit.id'),
        //                 // models.sequelize.col('SmeRequirement.projectId'),
        //                 // models.sequelize.col('SmeRequirement.businessUnitId'),
        //                 [models.sequelize.fn('date_part', 'month', models.sequelize.col('SmeRequirement.createdAt')), "month"],
        //                 [models.sequelize.fn("SUM", models.sequelize.col('employees')), "totalEmployees"],
        //             ],
        //             include: [
        //                 {
        //                     model: models.Project,
        //                     as: "project",
        //                     attributes: ["id", "name"]
        //                 },
        //                 {
        //                     model: models.BusinessUnit,
        //                     as: "businessUnit",
        //                     attributes: ["id", "name"]
        //                 }
        //             ],
        //             where: where_filter,
        //             raw: true
        //         },
        //         { page, perPage },
        //         {
        //             sortField: models.sequelize.col('businessUnit.id'),
        //             sortOrder: sortOrder,
        //         },
        //     )
        // );

        // const monthlySmeRequirements = await models.SmeRequirement.findAll({
        //     group: [
        //         models.sequelize.col('project.id'),
        //         models.sequelize.col('businessUnit.id'),
        //         models.sequelize.fn('date_part', 'month', models.sequelize.col('SmeRequirement.createdAt'))
        //     ],
        //     attributes: [
        //         [models.sequelize.fn('date_part', 'month', models.sequelize.col('SmeRequirement.createdAt')), "month"],
        //         [models.sequelize.fn("SUM", models.sequelize.col('employees')), "totalEmployees"],
        //     ],
        //     include: [
        //         {
        //             model: models.Project,
        //             as: "project",
        //             attributes: ["id", "name"]
        //         },
        //         {
        //             model: models.BusinessUnit,
        //             as: "businessUnit",
        //             attributes: ["id", "name"]
        //         }
        //     ],
        //     where: where_filter,
        //     raw: true
        // });

        const project = await models.Project.findByPk(projectId);
        if (projectId && !project) {
            throw new UserInputError(`no record found for the projectId: ${id}`)
        }

        if (!projectId && !startDate) {
            throw new UserInputError(`either projectId or startDate is required`)
        }

        let whereStatement = "where \"SmeRequirements\".\"clientId\" = :clientId ";
        const filters = { months, clientId: getClientId(user) };

        if (projectId) {
            whereStatement = "AND \"SmeRequirements\".\"projectId\" = :projectId ";
            filters.projectId = projectId

            const project = await models.Project.findByPk(projectId);
            filters.startDate = project.startDate;
        } else {
            filters.startDate = startDate;
        }

        const monthlySmeRequirements = await models.sequelize.query(
            "with calendar as( select date :startDate + (n || ' months')::interval calendarDate from generate_series(0, (:months-1)) n) \
             select \
                \"BusinessUnits\".\"id\" as \"businessUnit.id\", \
                \"BusinessUnits\".\"name\" as \"businessUnit.name\", \
                date_trunc('month', calendarDate) \"reqMonth\", \
                COALESCE(max(\"SmeRequirements\".\"employees\"), 0) as sme \
            from calendar inner join \"SmeRequirements\" \
            on (date_trunc('month', calendar.calendarDate) = date_trunc('month', \"SmeRequirements\".\"startDate\") \
            or date_trunc('month', calendar.calendarDate) = date_trunc('month', \"SmeRequirements\".\"endDate\")) \
            left join \"BusinessUnits\" on \"BusinessUnits\".\"id\"=\"SmeRequirements\".\"businessUnitId\"  \
            LEFT OUTER JOIN ( \"ProjectImpactedBu\" AS \"impactedBusinessUnits -> ProjectImpactedBu\" \
                INNER JOIN \"BusinessUnits\" AS \"impactedBusinessUnits\" \
                ON \"impactedBusinessUnits\".\"id\" = \"impactedBusinessUnits -> ProjectImpactedBu\".\"impactedBuId\" \
            ) \
            ON \"SmeRequirements\".\"projectId\" = \"impactedBusinessUnits -> ProjectImpactedBu\".\"projectId\" \
            AND ( \"impactedBusinessUnits\".\"deletedAt\" IS NULL ) " + whereStatement +
            "group by \"BusinessUnits\".\"id\", \"reqMonth\" \
            order by \"reqMonth\", \"BusinessUnits\".\"id\";",
            {
                replacements: filters,
                type: models.sequelize.QueryTypes.SELECT
            }
        );
        // const monthlySmeRequirements = await models.sequelize.query(
        //     "with calendar as( select date :startDate + (n || ' months')::interval calendarDate from generate_series(0, :months) n) select \"BusinessUnits\".\"id\" as \"businessUnit.id\", \"BusinessUnits\".\"name\" as \"businessUnit.name\", date_trunc('month', calendarDate) \"reqMonth\", COALESCE(max(\"SmeRequirements\".\"employees\"), 0) as sme from calendar inner join \"SmeRequirements\" on (date_trunc('month', calendar.calendarDate) = date_trunc('month', \"SmeRequirements\".\"startDate\") or date_trunc('month', calendar.calendarDate) = date_trunc('month', \"SmeRequirements\".\"endDate\")) left join \"BusinessUnits\" on \"BusinessUnits\".\"id\"=\"SmeRequirements\".\"businessUnitId\" where \"SmeRequirements\".\"projectId\" = :projectId group by \"BusinessUnits\".\"id\", \"reqMonth\" order by \"BusinessUnits\".\"id\", \"reqMonth\";",
        //     {
        //         replacements: { projectId: 1, startDate, months, },
        //         type: models.sequelize.QueryTypes.SELECT
        //     }
        // );

        return monthlySmeRequirements.map(monthlySmeRequirement => ({
            businessUnitId: monthlySmeRequirement["businessUnit.id"],
            businessUnit: {
                id: monthlySmeRequirement["businessUnit.id"],
                name: monthlySmeRequirement["businessUnit.name"]
            },
            reqMonth: monthlySmeRequirement.reqMonth,
            sme: monthlySmeRequirement.sme,

        }));
    } catch (error) {
        console.log(error)
        throw new Error(error.message);
    }
};

const getAllSmeRequirements = async (
    root,
    { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter },
    { user }
) => {
    const where_filter = createWhereFilter(filter);
    where_filter.clientId = getClientId(user);

    try {
        const smeRequirements = await models.SmeRequirement.findAndCountAll(
            paginate(
                {
                    where: where_filter,
                    include: [
                        {
                            model: models.Project,
                            as: "project",
                            // required: false,
                        },
                        {
                            model: models.BusinessUnit,
                            as: "businessUnit",
                            // required: false,
                        },
                    ],
                },
                { page, perPage },
                {
                    sortField: sortField,
                    sortOrder: sortOrder,
                },
            )
        );

        return paginateResults(smeRequirements.rows, smeRequirements.count);
    } catch (error) {
        console.log(error);
        throw new Error(error.message)
    }
};

const createSmeRequirements = async (root, { projectId, smeRequirements }, { user }) => {

    const project = await models.Project.findByPk(projectId);
    if (!project) {
        throw new UserInputError(`no record found for the projectId: ${projectId}`)
    }

    if (!smeRequirements || (smeRequirements && smeRequirements.length === 0)) {
        throw new UserInputError(`at least one SME requirement is required`)
    }

    try {
        const loggedInUser = user;
        const createdSmeRequirements = await models.sequelize.transaction(
            async (t) => {
                const businessUnitIds = _.uniq(_.map(smeRequirements, 'businessUnitId'));
                const businessUnits = await models.BusinessUnit.findAll({
                    where: {
                        id: businessUnitIds
                    }
                });

                if (businessUnits.length < businessUnitIds.length) {
                    throw new UserInputError(`some of the business units are invalid`)
                }

                const smeRequirementWithRelation = smeRequirements ?
                    smeRequirements.map(smeRequirement => ({
                        projectId,
                        businessUnitId: smeRequirement.businessUnitId,
                        startDate: smeRequirement.startDate,
                        endDate: smeRequirement.endDate,
                        employees: smeRequirement.employees,
                        clientId: getClientId(loggedInUser),
                    })) :
                    null;

                const createdSmeRequirements = smeRequirementWithRelation ?
                    await models.SmeRequirement.bulkCreate(smeRequirementWithRelation, { transaction: t }) :
                    null;

                return createdSmeRequirements;
            }
        );

        return createdSmeRequirements;
    } catch (error) {
        console.log(error);

        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!
        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        throw new Error(error.message);
    }
};

const updateSmeRequirements = async (root, { projectId, smeRequirements }, { user }) => {
    const project = await models.Project.findByPk(projectId);
    if (!project) {
        throw new UserInputError(`no record found for the projectId: ${projectId}`)
    }

    if (!smeRequirements || (smeRequirements && smeRequirements.length === 0)) {
        throw new UserInputError(`at least one SME requirement is required`)
    }

    // update the record if no error found
    try {
        const loggedInUser = user;
        const updatedSmeRequirements = await models.sequelize.transaction(
            async (t) => {
                const businessUnitIds = _.uniq(_.map(smeRequirements, 'businessUnitId'));
                const businessUnits = await models.BusinessUnit.findAll({
                    where: {
                        id: businessUnitIds
                    }
                });

                if (businessUnits.length < businessUnitIds.length) {
                    throw new UserInputError(`some of the business units are invalid`)
                }

                const currentSmeRequirements = await models.SmeRequirement.findAll({
                    where: {
                        projectId,
                    }
                });
                const currentSmeRequirementIds = _.map(currentSmeRequirements, 'id');

                // remove all the associated values
                if (currentSmeRequirementIds)
                    await models.SmeRequirement.destroy({ transaction: t, where: { id: currentSmeRequirementIds }, })

                const smeRequirementWithRelation = smeRequirements ?
                    smeRequirements.map(smeRequirement => ({
                        projectId,
                        businessUnitId: smeRequirement.businessUnitId,
                        startDate: smeRequirement.startDate,
                        endDate: smeRequirement.endDate,
                        employees: smeRequirement.employees,
                        clientId: getClientId(loggedInUser),
                    })) :
                    null;

                const createdSmeRequirements = smeRequirementWithRelation ?
                    await models.SmeRequirement.bulkCreate(smeRequirementWithRelation, { transaction: t }) :
                    null;

                return createdSmeRequirements;
            }
        );

        return updatedSmeRequirements;
    } catch (error) {
        console.log(error);

        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!
        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        throw new Error(error.message);
    }
};

const deleteSmeRequirement = async (root, { id }) => {
    const smeRequirement = await models.SmeRequirement.findByPk(id);
    if (!smeRequirement) {
        throw new UserInputError(`no record found for the id: ${id}`);
    }
    try {
        const smeRequirement = await models.SmeRequirement.destroy({
            where: { id },
        });

        return smeRequirement;
    } catch (error) {
        throw new Error(error.message);
    }
};

export default {
    Query: {
        smeRequirement: getSmeRequirement,
        allSmeRequirements: getAllSmeRequirements,
        monthlySmeRequirements: getMonthlySmeRequirements,
    },
    Mutation: {
        createSmeRequirements: createSmeRequirements,
        updateSmeRequirements: updateSmeRequirements,
        deleteSmeRequirement: deleteSmeRequirement,
    },
};
