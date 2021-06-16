require('dotenv').config()
const models = require('../models')
import { paginate, paginateResults, createWhereFilter } from "../utils/common";
import _ from 'lodash'

const getMasterData = async (root, { id }) => {
    try {
        const masterData = await models.MasterData.findByPk(id, {
            include: {
                model: models.MasterDataValue,
                as: 'masterDataValues',
                required: false,
            }
        });

        return masterData;
    } catch (error) {
        throw new Error(error.message)
    }
}

const getAllMasterData = async (root, { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }) => {
    const default_search_fields = ["name"];
    const where_filter = createWhereFilter(filter, default_search_fields);

    try {
        const masterData = await models.MasterData.findAndCountAll(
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

        return paginateResults(masterData.rows, masterData.count);
    } catch (error) {
        throw new Error(error.message)
    }
}


const createMasterData = async (root, { name, type, category, nameDescription, categoryDescription, masterDataValues }) => {
    try {
        const createdMasterData = await models.sequelize.transaction(async (t) => {

            const masterData = await models.MasterData.create({
                name,
                type,
                category,
                nameDescription,
                categoryDescription,
            }, { transaction: t });

            const masterDataValuesWithRelation = masterDataValues ? masterDataValues.map(masterDataValue => ({ masterDataId: masterData.id, name: masterDataValue.name, description: masterDataValue.description })) : null;

            if (masterDataValuesWithRelation)
                await models.MasterDataValue.bulkCreate(masterDataValuesWithRelation, { transaction: t });

            return masterData;
        });

        // If the execution reaches this line, the transaction has been committed successfully
        // `result` is whatever was returned from the transaction callback (the `masterData`, in this case)
        return await getMasterData(null, { id: createdMasterData.id });


    } catch (error) {
        console.log(error)

        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!
        throw new Error(error.message)
    }
}

const updateMasterData = async (root, { id, name, type, category, nameDescription, categoryDescription, masterDataValues }) => {

    // validate existence of record for the provided ID
    const masterData = await models.MasterData.findByPk(id);
    if (!masterData) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }

    // update the record if no error found
    try {
        const updatedMasterData = await models.sequelize.transaction(async (t) => {

            await models.MasterData.update(
                {
                    name,
                    type,
                    category,
                    nameDescription,
                    categoryDescription,
                },
                {
                    transaction: t,
                    where: { id: id },
                    returning: true,
                    plain: true
                }
            );
            const masterData = await getMasterData(null, { id: id });

            const masterDataValueIds = _.map(masterData.masterDataValues, 'id');

            // remove all the associated values
            if (masterDataValueIds)
                await models.MasterDataValue.destroy({ transaction: t, where: { id: masterDataValueIds }, })

            const masterDataValuesWithRelation = masterDataValues ? masterDataValues.map(masterDataValue => ({ masterDataId: id, name: masterDataValue.name, description: masterDataValue.description })) : null;

            if (masterDataValuesWithRelation)
                await models.MasterDataValue.bulkCreate(masterDataValuesWithRelation, { transaction: t });

            return masterData;
        });

        return await getMasterData(null, { id: updatedMasterData.id });

    } catch (error) {
        console.log(error)
        throw new Error(error.message)
    }
}

const deleteMasterData = async (root, { id }) => {
    const masterData = await models.MasterData.findByPk(id);
    if (!masterData) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }
    try {
        const masterData = await models.MasterData.destroy({ where: { id } })

        return masterData;
    } catch (error) {
        throw new Error(error.message)
    }
}

export default {
    Query: {
        masterData: getMasterData,
        allMasterData: getAllMasterData,
    },
    Mutation: {
        createMasterData: createMasterData,
        updateMasterData: updateMasterData,
        deleteMasterData: deleteMasterData
    }
}