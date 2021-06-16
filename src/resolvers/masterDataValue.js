require('dotenv').config()
const models = require('../models')
import { paginate, paginateResults, createWhereFilter } from "../utils/common";

const getMasterDataValue = async (root, { id }) => {
    try {
        const masterDataValue = await models.MasterDataValue.findByPk(id);

        return masterDataValue;
    } catch (error) {
        throw new Error(error.message)
    }
}

const getAllMasterDataValues = async (root, { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }) => {
    const default_search_fields = ["name"];
    const where_filter = createWhereFilter(filter, default_search_fields);

    try {
        const masterDataValues = await models.MasterDataValue.findAndCountAll(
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

        return paginateResults(masterDataValues.rows, masterDataValues.count);
    } catch (error) {
        throw new Error(error.message)
    }
}


const createMasterDataValue = async (root, { masterDataId, name, description }) => {
    try {
        const createdMasterDataValue = await models.sequelize.transaction(async (t) => {

            const masterDataValue = await models.MasterDataValue.create({
                masterDataId,
                name,
                description,
            }, { transaction: t });

            return masterDataValue;
        });

        // If the execution reaches this line, the transaction has been committed successfully
        // `result` is whatever was returned from the transaction callback (the `masterDataValue`, in this case)
        return await getMasterDataValue(null, { id: createdMasterDataValue.id });


    } catch (error) {

        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!
        throw new Error(error.message)
    }
}

const updateMasterDataValue = async (root, { id, masterDataId, name, description }) => {

    // validate existence of record for the provided ID
    const masterDataValue = await models.MasterDataValue.findByPk(id);
    if (!masterDataValue) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }

    // update the record if no error found
    try {
        const updatedMasterDataValue = await models.sequelize.transaction(async (t) => {

            await models.MasterDataValue.update(
                {
                    masterDataId,
                    name,
                    description,
                },
                {
                    transaction: t,
                    where: { id: id },
                    returning: true,
                    plain: true
                }
            );
        });

        return await getMasterDataValue(null, { id: id });

    } catch (error) {
        throw new Error(error.message)
    }
}

const deleteMasterDataValue = async (root, { id }) => {
    const masterDataValue = await models.MasterDataValue.findByPk(id);
    if (!masterDataValue) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }
    try {
        const masterDataValue = await models.MasterDataValue.destroy({ where: { id } })

        return masterDataValue;
    } catch (error) {
        throw new Error(error.message)
    }
}

export default {
    Query: {
        masterDataValue: getMasterDataValue,
        allMasterDataValues: getAllMasterDataValues,
    },
    Mutation: {
        createMasterDataValue: createMasterDataValue,
        updateMasterDataValue: updateMasterDataValue,
        deleteMasterDataValue: deleteMasterDataValue
    }
}