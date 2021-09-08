require('dotenv').config()
const models = require('../models')
import { paginate, paginateResults, createWhereFilter, getClientId } from "../utils/common";

const getFaq = async (root, { id }) => {
    try {
        const faq = await models.Faq.findByPk(id);

        return faq;
    } catch (error) {
        throw new Error(error.message)
    }
}

const getAllFaqs = async (root, { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }, { user }) => {
    const default_search_fields = ["question", "answer"];
    const where_filter = createWhereFilter(filter, default_search_fields);

    try {
        const faqs = await models.Faq.findAndCountAll(
            paginate(
                {
                    where: where_filter,
                },
                { page, perPage },
                {
                    sortField: sortField,
                    sortOrder: sortOrder,
                },
            )
        );

        return paginateResults(faqs.rows, faqs.count);
    } catch (error) {
        throw new Error(error.message)
    }
}


const createFaq = async (root, { question, answer }, { user }) => {
    try {

        const createdFaq = await models.sequelize.transaction(async (t) => {

            const faq = await models.Faq.create({
                question,
                answer,
            }, { transaction: t });

            return faq;
        });

        // If the execution reaches this line, the transaction has been committed successfully
        // `result` is whatever was returned from the transaction callback (the `faq`, in this case)
        return createdFaq;


    } catch (error) {

        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!
        throw new Error(error.message)
    }
}

const updateFaq = async (root, { id, question, answer }) => {

    // validate existence of record for the provided ID
    const faq = await models.Faq.findByPk(id);
    if (!faq) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }

    // update the record if no error found
    try {
        const updatedFaq = await models.sequelize.transaction(async (t) => {

            await models.Faq.update(
                {
                    question,
                    answer,
                },
                {
                    transaction: t,
                    where: { id: id },
                    returning: true,
                    plain: true
                }
            );

            const faq = await models.Faq.findByPk(id);

            return faq;
        });

        return updatedFaq;

    } catch (error) {
        throw new Error(error.message)
    }
}

const deleteFaq = async (root, { id }) => {
    const faq = await models.Faq.findByPk(id);
    if (!faq) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }
    try {
        const faq = await models.Faq.destroy({ where: { id } })

        return faq;
    } catch (error) {
        throw new Error(error.message)
    }
}

export default {
    Query: {
        faq: getFaq,
        allFaqs: getAllFaqs,
    },
    Mutation: {
        createFaq: createFaq,
        updateFaq: updateFaq,
        deleteFaq: deleteFaq
    }
}