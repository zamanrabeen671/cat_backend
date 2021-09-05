require("dotenv").config();
const models = require("../models");
import { paginateWithMultiOrdering, paginateResults, createWhereFilter } from "../utils/common";
import _ from "lodash";
import { UserInputError } from "apollo-server";

const getAssessmentSubType = async (root, { id }) => {
    try {
        const assessmentSubType = await models.AssessmentSubType.findByPk(id, {
            include: [
                {
                    model: models.AssessmentType,
                    as: "assessmentType",
                },
                {
                    model: models.AssessmentValue,
                    as: "assessmentValues",
                },
            ],
        });

        return assessmentSubType;
    } catch (error) {
        throw new Error(error.message);
    }
};

const getAllAssessmentSubTypes = async (
    root,
    { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }
) => {
    console.log({ page, perPage, sortField, sortOrder, filter });
    const default_search_fields = ["name"];
    const where_filter = createWhereFilter(filter, default_search_fields);

    try {
        const assessmentSubTypes =
            await models.AssessmentSubType.findAndCountAll(
                paginateWithMultiOrdering(
                    {
                        where: where_filter,
                        include: [
                            {
                                model: models.AssessmentType,
                                as: "assessmentType",
                            },
                            {
                                model: models.AssessmentValue,
                                as: "assessmentValues",
                            },
                        ],
                        distinct: true,
                    },
                    { page, perPage },
                    [
                        // [{ model: models.AssessmentSubType, as: "assessmentSubTypes" }, "id", "ASC"],
                    ],
                )
            );

        return paginateResults(
            assessmentSubTypes.rows,
            assessmentSubTypes.count
        );
    } catch (error) {
        throw new Error(error.message);
    }
};

export default {
    Query: {
        assessmentSubType: getAssessmentSubType,
        allAssessmentSubTypes: getAllAssessmentSubTypes,
    },
    Mutation: {
    },
};
