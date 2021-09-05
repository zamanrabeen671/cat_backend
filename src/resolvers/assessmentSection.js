require("dotenv").config();
const models = require("../models");
import { paginateWithMultiOrdering, paginateResults, createWhereFilter } from "../utils/common";
import _ from "lodash";

const getAssessmentSection = async (root, { id }) => {
    try {
        const assessmentSection = await models.AssessmentSection.findByPk(id, {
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

        return assessmentSection;
    } catch (error) {
        throw new Error(error.message);
    }
};

const getAllAssessmentSections = async (
    root,
    { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }
) => {
    console.log({ page, perPage, sortField, sortOrder, filter });
    const default_search_fields = ["name"];
    const where_filter = createWhereFilter(filter, default_search_fields);

    try {
        const assessmentSections =
            await models.AssessmentSection.findAndCountAll(
                paginateWithMultiOrdering(
                    {
                        where: where_filter,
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
                        distinct: true,
                    },
                    { page, perPage },
                    [
                        [{ model: models.AssessmentType, as: "assessmentTypes" }, { model: models.AssessmentSubType, as: "assessmentSubTypes" }, "id", "ASC"],
                    ],
                )
            );

        return paginateResults(
            assessmentSections.rows,
            assessmentSections.count
        );
    } catch (error) {
        throw new Error(error.message);
    }
};

const createAssessmentSection = async (root, { name }) => {
    try {
        const createdAssessmentSection = await models.sequelize.transaction(
            async (t) => {
                const assessmentSection = await models.AssessmentSection.create(
                    {
                        name,
                    },
                    { transaction: t }
                );

                return assessmentSection;
            }
        );

        return createdAssessmentSection;
    } catch (error) {
        console.log(error);

        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!
        throw new Error(error.message);
    }
};

const updateAssessmentSection = async (root, { id, name }) => {
    // validate existence of record for the provided ID
    const assessmentSection = await models.AssessmentSection.findByPk(id);
    if (!assessmentSection) {
        throw new UserInputError(`no record found for the id: ${id}`);
    }

    // update the record if no error found
    try {
        const updatedAssessmentSection = await models.sequelize.transaction(
            async (t) => {
                await models.AssessmentSection.update(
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
                const assessmentSection = await getAssessmentSection(null, {
                    id: id,
                });

                return assessmentSection;
            }
        );

        return updatedAssessmentSection;
    } catch (error) {
        console.log(error);
        throw new Error(error.message);
    }
};

const deleteAssessmentSection = async (root, { id }) => {
    const assessmentSection = await models.AssessmentSection.findByPk(id);
    if (!assessmentSection) {
        throw new UserInputError(`no record found for the id: ${id}`);
    }
    try {
        const assessmentSection = await models.AssessmentSection.destroy({
            where: { id },
        });

        return assessmentSection;
    } catch (error) {
        throw new Error(error.message);
    }
};

export default {
    Query: {
        assessmentSection: getAssessmentSection,
        allAssessmentSections: getAllAssessmentSections,
    },
    Mutation: {
        // createAssessmentSection: createAssessmentSection,
        // updateAssessmentSection: updateAssessmentSection,
        // deleteAssessmentSection: deleteAssessmentSection,
    },
};
