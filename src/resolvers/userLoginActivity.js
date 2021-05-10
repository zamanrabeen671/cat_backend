require('dotenv').config()
const models = require('../models')
import { paginate, paginateResults } from "../utils/common";


const getUserLoginActivity = async (root, { id }) => {
    try {
        return models.UserLoginActivity.findByPk(id)
    } catch (error) {
        throw new Error(error.message)
    }
}

const getAllUserLoginActivities = async (root, { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }) => {

    try {
        const userLoginActivities = await models.UserLoginActivity.findAndCountAll(
            paginate(
                {
                    where: filter
                },
                { page, perPage },
                {
                    sortField: sortField,
                    sortOrder: sortOrder,
                },
            )
        );

        return paginateResults(userLoginActivities.rows, userLoginActivities.count);
    } catch (error) {
        throw new Error(error.message)
    }
}

export default {
    Query: {
        userLoginActivity: getUserLoginActivity,
        allUserLoginActivities: getAllUserLoginActivities,
    }
}