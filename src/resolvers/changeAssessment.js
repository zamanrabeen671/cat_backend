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

const getAssessmentOverview = async (
    root,
    { projectId, businessUnitId }
) => {
    const where_filter = { projectId, businessUnitId };
    const changeComponentsId = 2;

    try {
        const changeAssessments = await models.ChangeAssessment.findAndCountAll(
            paginate(
                {
                    where: where_filter,
                    include: [
                        {
                            model: models.Project,
                            as: "project",
                            required: false,
                            include: {
                                model: models.User,
                                as: "changeLeader",
                                required: false,
                            }
                        },
                        {
                            model: models.ChangeAssessmentValue,
                            as: "changeAssessmentValues",
                            required: false,
                            include: [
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
                            ]
                        },
                    ]
                },
                { page: 1, perPage: 1 },
                {
                    sortField: "id",
                    sortOrder: "DESC",
                }
            )
        );

        if (!changeAssessments || (changeAssessments && changeAssessments.rows.length === 0)) {
            throw new UserInputError(`no assessments found`);
        }

        // there should be only one change assessment for provided Project and BU
        const changeAssessment = changeAssessments.rows[0]

        // sum of all ratings of "overall change assessment", "change environment", "change components" except "new roles" of "overall change assessment"  { exclude_ids = [6, 20] }
        /*
        const assessmentSubTypeIdFilter = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48]
        const overallChangeImpact = changeAssessment.changeAssessmentValues
            .filter(changeAssessmentValue => assessmentSubTypeIdFilter.includes(changeAssessmentValue.assessmentSubTypeId));
        */

        const overallChangeImpacts = changeAssessment
            .changeAssessmentValues
            .filter(
                changeAssessmentValue => (
                    changeAssessmentValue.assessmentSubTypeId >= 1 &&
                    changeAssessmentValue.assessmentSubTypeId <= 48 &&
                    changeAssessmentValue.assessmentSubTypeId != 6 &&
                    changeAssessmentValue.assessmentSubTypeId != 20
                )
            );

        const overallChangeImpactValue = overallChangeImpacts.reduce((a, { assessmentValue: { rating } }) => a + rating, 0);

        const changeManagementImpacts = overallChangeImpacts.filter(overallChangeImpact => overallChangeImpact.assessmentSectionId === changeComponentsId);

        const scaleEffortValues = overallChangeImpacts.filter(overallChangeImpact => overallChangeImpact.assessmentSubType.name === "Rating - Scale/Effort");
        const overallChangeMgtImpactValue1 = scaleEffortValues.reduce((a, { assessmentValue: { rating } }) => a + rating, 0);

        const challengeValues = overallChangeImpacts.filter(overallChangeImpact => overallChangeImpact.assessmentSubType.name === "Rating - Challenge");
        const overallChangeMgtImpactValue2 = challengeValues.reduce((a, { assessmentValue: { rating } }) => a + rating, 0);

        const overallChangeMgtImpactValues = [overallChangeMgtImpactValue1, overallChangeMgtImpactValue2]

        return {
            id: changeAssessment.id,
            projectId: changeAssessment.projectId,
            project: changeAssessment.project,
            businessUnitId: changeAssessment.businessUnitId,
            overallChangeImpactValue: overallChangeImpactValue,
            changeManagementImpacts: changeManagementImpacts,
            // scaleEffortImpacts:scaleEffortValues,
            // challengeImpacts:challengeValues,
            overallChangeMgtImpactValues: overallChangeMgtImpactValues,
            q1: changeAssessment.q1,
            q2: changeAssessment.q2,
            q3: changeAssessment.q3,
            q4: changeAssessment.q4,
            createdAt: changeAssessment.createdAt,
            updatedAt: changeAssessment.updatedAt,
        };

    } catch (error) {
        console.log(error)

        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        throw new Error(error.message);
    }
};

const createChangeAssessment = async (
    root,
    {
        projectId,
        businessUnitId,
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
        assessmentOverview: getAssessmentOverview,
    },
    Mutation: {
        createChangeAssessment: createChangeAssessment,
        updateChangeAssessment: updateChangeAssessment,
        deleteChangeAssessment: deleteChangeAssessment,
    },
};
