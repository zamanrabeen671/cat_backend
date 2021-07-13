const models = require("../models");
import { paginate, paginateResults, createWhereFilter } from "../utils/common";
require("dotenv").config();
import _ from 'lodash';
import { ApolloError, UserInputError } from "apollo-server";

const getChangeAssessment = async (root, { id }) => {
    try {
        return models.ChangeAssessment.findByPk(id, {
            include: [
                {
                    model: models.Project,
                    as: "project",
                    required: false,
                },
                {
                    model: models.BusinessUnit,
                    as: "businessUnit",
                    required: false,
                },
                {
                    model: models.ChangeAssessmentValue,
                    as: "changeAssessmentValues",
                    required: false,
                    include: [
                        {
                            model: models.AssessmentSection,
                            as: "assessmentSection",
                            required: false,
                        },
                        {
                            model: models.AssessmentType,
                            as: "assessmentType",
                            required: false,
                        },
                        {
                            model: models.AssessmentSubType,
                            as: "assessmentSubType",
                            required: false,
                        },
                        {
                            model: models.AssessmentValue,
                            as: "assessmentValue",
                            required: false,
                        },
                    ],
                },
            ],
        });
    } catch (error) {
        throw new Error(error.message);
    }
};

const getAllChangeAssessments = async (
    root,
    { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }
) => {
    const default_search_fields = ["name"];
    const where_filter = createWhereFilter(filter, default_search_fields);

    try {
        const changeAssessments = await models.ChangeAssessment.findAndCountAll(
            paginate(
                {
                    where: where_filter,
                },
                { page, perPage },
                {
                    sortField: sortField,
                    sortOrder: sortOrder,
                }
            )
        );

        return paginateResults(changeAssessments.rows, changeAssessments.count);
    } catch (error) {
        throw new Error(error.message);
    }
};

const createChangeAssessment = async (
    root,
    {
        projectId,
        businessUnitId,
        assessedDate,
        q1,
        q2,
        q3,
        q4,
        changeAssessmentValues,
    }
) => {
    try {
        const changeAssessment = await models.ChangeAssessment.create({
            projectId,
            businessUnitId,
            assessedDate,
            q1,
            q2,
            q3,
            q4,
        });

        if (changeAssessmentValues)
            await models.ChangeAssessmentValue.bulkCreate(
                changeAssessmentValues.map((changeAssessmentValue) => ({
                    ...changeAssessmentValue,
                    changeAssessmentId: changeAssessment.id,
                }))
            );

        return getChangeAssessment(null, { id: changeAssessment.id });
    } catch (error) {
        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!

        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        console.log(error);
        throw new Error(error.message);
    }
};

const updateChangeAssessment = async (
    root,
    {
        id,
        projectId,
        businessUnitId,
        assessedDate,
        q1,
        q2,
        q3,
        q4,
        changeAssessmentValues,
    }
) => {

    // validate existence of record for the provided ID
    const changeAssessment = await models.ChangeAssessment.findByPk(id);
    if (!changeAssessment) {
        throw new UserInputError(`no record found for the id: ${id}`);
    }

    // update the record if no error found
    try {
        const updatedChangeAssessment = await models.sequelize.transaction(async (t) => {
            await models.ChangeAssessment.update(
                {
                    projectId,
                    businessUnitId,
                    assessedDate,
                    q1,
                    q2,
                    q3,
                    q4,
                },
                {
                    transaction: t,
                    where: { id: id },
                    returning: true,
                    plain: true,
                }
            );

            const changeAssessment = await getChangeAssessment(null, { id: id });

            const changeAssessmentValueIds = _.map(changeAssessment.changeAssessmentValues, 'id');

            // remove all the associated values
            if (changeAssessmentValueIds)
                await models.ChangeAssessmentValue.destroy({ transaction: t, where: { id: changeAssessmentValueIds }, })

            if (changeAssessmentValues)
                await models.ChangeAssessmentValue.bulkCreate(
                    changeAssessmentValues.map((changeAssessmentValue) => ({
                        ...changeAssessmentValue,
                        changeAssessmentId: changeAssessment.id,
                    })),
                    { transaction: t }
                );

            return changeAssessment;
        });

        return await getChangeAssessment(null, { id: updatedChangeAssessment.id });

    } catch (error) {
        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!

        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        console.log(error);
        throw new Error(error.message);
    }
};

const deleteChangeAssessment = async (root, { id }) => {
    const changeAssessment = await models.ChangeAssessment.findByPk(id);
    if (!role) {
        throw new UserInputError(`no record found for the id: ${id}`);
    }
    try {
        const changeAssessment = await models.ChangeAssessment.destroy({
            where: { id },
        });

        return changeAssessment;
    } catch (error) {
        throw new Error(error.message);
    }
};

export default {
    Query: {
        changeAssessment: getChangeAssessment,
        allChangeAssessments: getAllChangeAssessments,
    },
    Mutation: {
        createChangeAssessment: createChangeAssessment,
        updateChangeAssessment: updateChangeAssessment,
        deleteChangeAssessment: deleteChangeAssessment,
    },
};
