require("dotenv").config();
const models = require("../models");
import { paginate, paginateResults, createWhereFilter } from "../utils/common";
import _ from "lodash";

const getAssessmentValue = async (root, { id }) => {
    try {
        const assessmentValue = await models.AssessmentValue.findByPk(id, {
            include: {
                model: models.AssessmentType,
                as: "assessmentTypes",
                // required: false,
                include: {
                    model: models.AssessmentSubType,
                    as: "assessmentSubTypes",
                    // required: false,
                    include: {
                        model: models.AssessmentValue,
                        as: "assessmentValues",
                        // required: false,
                    },
                },
            },
        });

        return assessmentValue;
    } catch (error) {
        throw new Error(error.message);
    }
};

const getAllAssessmentValues = async (
    root,
    { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }
) => {
    console.log({ page, perPage, sortField, sortOrder, filter });
    const default_search_fields = ["name"];
    const where_filter = createWhereFilter(filter, default_search_fields);
    const assessmentSubTypeFilter =
        where_filter && where_filter.assessmentSubTypeIds
            ? { id: where_filter.assessmentSubTypeIds }
            : null;
    delete where_filter.assessmentSubTypeIds;

    try {
        const assessmentValues = await models.AssessmentValue.findAndCountAll(
            paginate(
                {
                    where: where_filter,
                    include: [
                        {
                            model: models.AssessmentSubType,
                            as: "assessmentSubTypes",
                            where: assessmentSubTypeFilter,
                        },
                    ],
                },
                { page, perPage },
                {
                    sortField: sortField,
                    sortOrder: sortOrder,
                }
            )
        );

        return paginateResults(assessmentValues.rows, assessmentValues.count);
    } catch (error) {
        throw new Error(error.message);
    }
};

const createAssessmentValue = async (root, { name }) => {
    try {
        const createdAssessmentValue = await models.sequelize.transaction(
            async (t) => {
                const assessmentValue = await models.AssessmentValue.create(
                    {
                        name,
                    },
                    { transaction: t }
                );

                return assessmentValue;
            }
        );

        return createdAssessmentValue;
    } catch (error) {
        console.log(error);

        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!
        throw new Error(error.message);
    }
};

const updateAssessmentValue = async (root, { id, name }) => {
    // validate existence of record for the provided ID
    const assessmentValue = await models.AssessmentValue.findByPk(id);
    if (!assessmentValue) {
        throw new UserInputError(`no record found for the id: ${id}`);
    }

    // update the record if no error found
    try {
        const updatedAssessmentValue = await models.sequelize.transaction(
            async (t) => {
                await models.AssessmentValue.update(
                    {
                        name,
                    },
                    {
                        transaction: t,
                        where: { id: id },
                        returning: true,
                        plain: true,
                    }
                );
                const assessmentValue = await getAssessmentValue(null, {
                    id: id,
                });

                return assessmentValue;
            }
        );

        return updatedAssessmentValue;
    } catch (error) {
        console.log(error);
        throw new Error(error.message);
    }
};

const deleteAssessmentValue = async (root, { id }) => {
    const assessmentValue = await models.AssessmentValue.findByPk(id);
    if (!assessmentValue) {
        throw new UserInputError(`no record found for the id: ${id}`);
    }
    try {
        const assessmentValue = await models.AssessmentValue.destroy({
            where: { id },
        });

        return assessmentValue;
    } catch (error) {
        throw new Error(error.message);
    }
};

export default {
    Query: {
        assessmentValue: getAssessmentValue,
        allAssessmentValues: getAllAssessmentValues,
    },
    Mutation: {
        // createAssessmentValue: createAssessmentValue,
        // updateAssessmentValue: updateAssessmentValue,
        // deleteAssessmentValue: deleteAssessmentValue,
    },
};
