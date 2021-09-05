require("dotenv").config();
const models = require("../models");
import { paginateWithMultiOrdering, paginateResults, createWhereFilter } from "../utils/common";
import _ from "lodash";
import { UserInputError } from "apollo-server";

const getAssessmentType = async (root, { id }) => {
    console.log("getAssessmentType", id)
    try {
        const assessmentType = await models.AssessmentType.findByPk(id, {
            include: [
                {
                    model: models.AssessmentSection,
                    as: "assessmentSection",
                },
                {
                    model: models.AssessmentSubType,
                    as: "assessmentSubTypes",
                    required: false,
                    include: {
                        model: models.AssessmentValue,
                        as: "assessmentValues",
                    },

                },
            ],
        });

        return assessmentType;
    } catch (error) {
        console.log(error)
        throw new Error(error.message);
    }
};

const getAllAssessmentTypes = async (
    root,
    { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }
) => {
    console.log({ page, perPage, sortField, sortOrder, filter });
    const default_search_fields = ["name"];
    const where_filter = createWhereFilter(filter, default_search_fields);

    try {
        const assessmentTypes =
            await models.AssessmentType.findAndCountAll(
                paginateWithMultiOrdering(
                    {
                        where: where_filter,
                        include: [
                            {
                                model: models.AssessmentSection,
                                as: "assessmentSection",
                            },
                            {
                                model: models.AssessmentSubType,
                                as: "assessmentSubTypes",
                                include: {
                                    model: models.AssessmentValue,
                                    as: "assessmentValues",
                                },

                            },
                        ],
                        distinct: true,
                    },
                    { page, perPage },
                    [
                        [{ model: models.AssessmentSubType, as: "assessmentSubTypes" }, "id", "ASC"],
                    ],
                )
            );

        return paginateResults(
            assessmentTypes.rows,
            assessmentTypes.count
        );
    } catch (error) {
        throw new Error(error.message);
    }
};

const createAssessmentType = async (root, { name }) => {
    try {
        const createdAssessmentType = await models.sequelize.transaction(
            async (t) => {
                const assessmentType = await models.AssessmentType.create(
                    {
                        name,
                    },
                    { transaction: t }
                );

                return assessmentType;
            }
        );

        return createdAssessmentType;
    } catch (error) {
        console.log(error);

        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!
        throw new Error(error.message);
    }
};

const updateAssessmentType = async (root, { id, assessmentTypeDescription, assessmentSubTypeId, assessmentSubTypeDescription, assessmentValues }) => {
    // validate existence of record for the provided ID
    const assessmentType = await models.AssessmentType.findByPk(id);
    if (!assessmentType) {
        throw new UserInputError(`no record found for the id: ${id}`);
    }

    const assessmentSubType = await models.AssessmentSubType.findByPk(assessmentSubTypeId);
    if (!assessmentSubType) {
        throw new UserInputError(`no record found for the assessmentSubTypeId: ${assessmentSubTypeId}`);
    }

    // update the record if no error found
    try {
        const updatedAssessmentType = await models.sequelize.transaction(
            async (t) => {
                await models.AssessmentType.update(
                    {
                        description: assessmentTypeDescription,
                    },
                    {
                        transaction: t,
                        where: { id: id },
                        returning: true,
                        plain: true,
                    }
                );

                await models.AssessmentSubType.update(
                    {
                        description: assessmentSubTypeDescription,
                    },
                    {
                        transaction: t,
                        where: { id: assessmentSubTypeId },
                        returning: true,
                        plain: true,
                    }
                );

                if (assessmentValues && assessmentValues.length) {
                    assessmentValues.forEach(async (assessmentValue) => {
                        await models.AssessmentValue.update(
                            {
                                nature: assessmentValue.nature,
                                description: assessmentValue.description,
                            },
                            {
                                transaction: t,
                                where: { id: assessmentValue.id },
                                returning: true,
                                plain: true,
                            }
                        );
                    });
                }

                const assessmentType = await getAssessmentType(null, {
                    id: id,
                });

                return assessmentType;
            }
        );

        return updatedAssessmentType;
    } catch (error) {
        console.log(error)

        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        throw new Error(error.message);
    }
};

const deleteAssessmentType = async (root, { id }) => {
    const assessmentType = await models.AssessmentType.findByPk(id);
    if (!assessmentType) {
        throw new UserInputError(`no record found for the id: ${id}`);
    }
    try {
        const assessmentType = await models.AssessmentType.destroy({
            where: { id },
        });

        return assessmentType;
    } catch (error) {
        throw new Error(error.message);
    }
};

export default {
    Query: {
        assessmentType: getAssessmentType,
        allAssessmentTypes: getAllAssessmentTypes,
    },
    Mutation: {
        // createAssessmentType: createAssessmentType,
        updateAssessmentType: updateAssessmentType,
        // deleteAssessmentType: deleteAssessmentType,
    },
};
