require('dotenv').config()
const models = require('../models')
import { paginate, paginateResults, createWhereFilter } from "../utils/common";

const getMilestone = async (root, { id }) => {
    try {
        const milestone = await models.Milestone.findByPk(id, {
            include: {
                model: models.Project,
                as: 'project',
                required: false,
            }
        });

        return milestone;
    } catch (error) {
        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        console.log(error)
        throw new Error(error.message);
    }
}

const getAllMilestones = async (root, { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }) => {
    const default_search_fields = ["name"];
    const where_filter = createWhereFilter(filter, default_search_fields);

    try {
        const milestones = await models.Milestone.findAndCountAll(
            paginate(
                {
                    where: where_filter,
                    distinct: true,
                },
                { page, perPage },
                {
                    sortField: sortField,
                    sortOrder: sortOrder,
                },
            )
        );

        return paginateResults(milestones.rows, milestones.count);
    } catch (error) {
        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        console.log(error)
        throw new Error(error.message);
    }
}


const createMilestone = async (root, { name, projectPhase, startDate, endDate, projectId }) => {
    try {
        const createdMilestone = await models.sequelize.transaction(async (t) => {

            const milestone = await models.Milestone.create({
                name,
                projectPhase,
                startDate,
                endDate,
                projectId,
            }, { transaction: t });

            return milestone;
        });

        // If the execution reaches this line, the transaction has been committed successfully
        // `result` is whatever was returned from the transaction callback (the `milestone`, in this case)
        return await getMilestone(null, { id: createdMilestone.id });


    } catch (error) {

        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!
        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        console.log(error)
        throw new Error(error.message);
    }
}

const createMilestones = async (root, { projectId, milestones }) => {
    try {
        // validate existence of record for the provided ID
        const project = await models.Project.findByPk(projectId);
        if (!project) {
            throw new UserInputError(`no project found for the id: ${id}`)
        }

        const createdMilestones = await models.sequelize.transaction(async (t) => {

            const bulkInsertedMilestones = await models.Milestone.bulkCreate(milestones.map(milestone => ({
                ...milestone,
                projectId,
            })), { transaction: t });

            console.log(bulkInsertedMilestones)

            return bulkInsertedMilestones;
        });

        // If the execution reaches this line, the transaction has been committed successfully
        // `result` is whatever was returned from the transaction callback (the `milestone`, in this case)
        return await createdMilestones;


    } catch (error) {

        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!

        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        console.log(error)
        throw new Error(error.message);
    }
}

const updateMilestone = async (root, { id, name, projectPhase, startDate, endDate, projectId }) => {

    // validate existence of record for the provided ID
    const milestone = await models.Milestone.findByPk(id);
    if (!milestone) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }

    // update the record if no error found
    try {
        const updatedMilestone = await models.sequelize.transaction(async (t) => {

            await models.Milestone.update(
                {
                    name,
                    projectPhase,
                    startDate,
                    endDate,
                    projectId,
                },
                {
                    transaction: t,
                    where: { id: id },
                    returning: true,
                    plain: true
                }
            );

            const milestone = await models.Milestone.findByPk(id);

            return milestone;
        });

        return await getMilestone(null, { id: updatedMilestone.id });

    } catch (error) {
        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        console.log(error)
        throw new Error(error.message);
    }
}

const updateMilestones = async (root, { projectId, milestones }) => {
    try {
        // validate existence of record for the provided ID
        const project = await models.Project.findByPk(projectId);
        if (!project) {
            throw new UserInputError(`no project found for the id: ${id}`)
        }

        const updatedMilestones = await models.sequelize.transaction(async (t) => {

            await models.Milestone.destroy({ transaction: t, where: { projectId }, });

            const bulkInsertedMilestones = await models.Milestone.bulkCreate(milestones.map(milestone => ({
                ...milestone,
                projectId,
            })), { transaction: t });

            return bulkInsertedMilestones;
        });

        // If the execution reaches this line, the transaction has been committed successfully
        // `result` is whatever was returned from the transaction callback (the `milestone`, in this case)
        return await updatedMilestones;


    } catch (error) {

        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!

        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        console.log(error)
        throw new Error(error.message);
    }
}

const deleteMilestone = async (root, { id }) => {
    const milestone = await models.Milestone.findByPk(id);
    if (!milestone) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }
    try {
        const milestone = await models.Milestone.destroy({ where: { id } })

        return milestone;
    } catch (error) {
        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        console.log(error)
        throw new Error(error.message);
    }
}

export default {
    Query: {
        milestone: getMilestone,
        allMilestones: getAllMilestones,
    },
    Mutation: {
        createMilestone: createMilestone,
        createMilestones: createMilestones,
        updateMilestone: updateMilestone,
        updateMilestones: updateMilestones,
        deleteMilestone: deleteMilestone
    }
}