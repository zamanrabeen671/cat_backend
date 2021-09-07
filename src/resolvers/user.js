const models = require('../models')
const bcrypt = require('bcryptjs')
import { paginate, paginateResults, hasPermissions, createWhereFilter, userPermissions, getClientId, sendMail } from "../utils/common";
const jsonwebtoken = require('jsonwebtoken')
require('dotenv').config()
import {
    ApolloError, UserInputError, ForbiddenError, ValidationError
} from "apollo-server";
import _ from "lodash";
import { ValidationError as SequelizeValidationError, Op } from "sequelize";

// const me = async (_, args, { user }) => {
//     console.log("models.User.findByPk(user.id)", models.User.findByPk(user.id));
//     if (!user) throw new Error('You are not authenticated')

//     return await models.User.findByPk(user.id)
// }

export const getUser = async (root, { id }) => {
    try {
        const user = models.User.findByPk(id, {
            include: [
                {
                    model: models.BusinessUnit,
                    as: 'businessUnit',
                    required: false
                },
                {
                    model: models.Role,
                    as: 'roles',
                    required: false
                },
            ]
        });

        return user;
    } catch (error) {
        throw new Error(error.message)
    }
}

const getAllUsers = async (root, { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }, { user }) => {

    if (!user.isSuperAdmin && !user.isCustomerAdmin) {
        throw new ForbiddenError("You are not allowed to view user list")
    }

    let filter_roles;
    let filter_role_names;

    const action = {
        [Op.contains]: ["view"]
    }

    if (user.isSuperAdmin) {
        // if (await hasPermissions(user.id, { resource: "Customer", action })) {
        filter = { ...filter, isCustomerAdmin: true }
        // } else {
        //     throw new ForbiddenError("You do not have permission to view customer list")
        // }
    } else if (user.isCustomerAdmin) {
        // if (await hasPermissions(user.id, { resource: "User", action })) {
        filter = { ...filter, isCustomerAdmin: false, isSuperAdmin: false }
        // } else {
        //     throw new ForbiddenError("You do not have permission to view user list")
        // }
    } else {
        throw new ForbiddenError("You do not have permission to view user list")
    }

    if (filter) {
        filter_roles = filter.roles ? { id: filter.roles } : null;
        filter_role_names = filter.role_names ? { name: filter.role_names } : null;
        delete filter.roles;
        delete filter.role_names;
    }

    const default_search_fields = ["fullName", "companyName", "email"];
    const where_filter = createWhereFilter(filter, default_search_fields);

    // if the logged in user is customer admin, show him the users belongs to him
    if (user.isCustomerAdmin)
        where_filter.customerAdminId = getClientId(user);

    try {
        const users = await models.User.findAndCountAll(
            paginate(
                {
                    where: where_filter, // conditions
                    include: [
                        {
                            model: models.BusinessUnit,
                            as: 'businessUnit',
                            // required: true
                        },
                        {
                            model: models.Role,
                            as: 'roles',
                            // required: false,
                            where: filter_roles || filter_role_names
                        },
                    ]
                },
                { page, perPage },
                {
                    sortField: sortField,
                    sortOrder: sortOrder,
                },
            )
        );

        return paginateResults(users.rows, users.count);
    } catch (error) {
        throw new Error(error.message)
    }
}

const checkRole = (roles, role_name) => {
    if (roles) {
        return Boolean(roles.find(role => role.name.toLowerCase() === role_name.toLowerCase()))
    }
    return false;
}

const createUser = async (root, { surname, firstName, fullName, email, companyName, location, industry, isManagedService, customerAdminName, description, status = true, businessUnitId, roles }, { user }) => {
    const loggedInUser = user;
    if (!loggedInUser.isSuperAdmin && !loggedInUser.isCustomerAdmin) {
        throw new ForbiddenError("You are not allowed to create user")
    }

    const action = {
        [Op.contains]: ["create"]
    }

    const userType = {
        isCustomerAmin: loggedInUser.isSuperAdmin ? true : false,
        roles: loggedInUser.isSuperAdmin ? null : roles,
    }

    // if (user.isSuperAdmin) {
    //     if (!await hasPermissions(user.id, { resource: "Customer", action })) {
    //         throw new ForbiddenError("You do not have permission to create customer")
    //     }
    // } else if (user.isCustomerAdmin) {
    //     if (!await hasPermissions(user.id, { resource: "User", action })) {
    //         throw new ForbiddenError("You do not have permission to create user")
    //     }
    // }

    const newPassword = Math.random() // Generate random number, eg: 0.123456
        .toString(36) // Convert  to base-36 : "0.4fzyo82mvyr"
        .slice(-8); // Cut off last 8 characters : "yo82mvyr"
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    try {
        const createdUser = await models.sequelize.transaction(async (t) => {

            const user = await models.User.create({
                surname,
                firstName,
                fullName,
                email,
                companyName,
                location,
                industry,
                isManagedService,
                customerAdminName,
                description,
                status,
                password: hashedPassword,
                isSuperAdmin: false,
                isCustomerAdmin: userType.isCustomerAmin,
                businessUnitId,
                customerAdminId: loggedInUser.isCustomerAdmin ? loggedInUser.id : null, // add customer id (user.id) only if the user is created by customer
            }, { transaction: t });

            if (userType.roles)
                await user.setRoles(userType.roles, { transaction: t });

            return user;
        });

        // If the execution reaches this line, the transaction has been committed successfully
        // `result` is whatever was returned from the transaction callback (the `user`, in this case)
        sendMail({
            to: email,
            subject: `Your Password for TCSCAT`,
            text: `Your Password for TCSCAT is: ${newPassword}`,
            html: `Your Password for TCSCAT is: <strong>${newPassword}</strong>`,
        })
        return await getUser(null, { id: createdUser.id })

    } catch (error) {
        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!

        if (error instanceof SequelizeValidationError) {
            // concat error messages
            const error_messages = _.map(error.errors, error => `${error.path}: ${error.message}`).join(", ");
            throw new UserInputError(error_messages)
        }
        throw new Error(error.message)
    }
}

const updateUser = async (root, { id, surname, firstName, fullName, email, companyName, location, industry, isManagedService, customerAdminName, description, status = true, businessUnitId, roles }) => {

    // validate existence of record for the provided ID
    const user = await models.User.findByPk(id);
    if (!user) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }

    // update the record if no error found
    try {
        await models.sequelize.transaction(async (tx) => {
            await models.User.update({
                surname,
                firstName,
                fullName,
                email,
                companyName,
                location,
                industry,
                isManagedService,
                customerAdminName,
                description,
                businessUnitId,
                status
            }, {
                transaction: tx,
                where: { id: id },
                returning: true,
                plain: true
            });

            if (roles) await user.setRoles(roles);

            return user;
        })

        // get the updated record
        const updatedUser = await models.User.findByPk(id);

        return updatedUser;
    } catch (error) {
        if (error.name === "UserInputError")
            throw new UserInputError(error.message)
        console.log(error)
        throw new Error(error.message)
    }
}

const registerUser = async (root, { surname, firstName, fullName, email, password, description }) => {
    try {
        const user = await models.User.create({
            surname,
            firstName,
            fullName,
            email,
            password: await bcrypt.hash(password, 10),
            description,
            businessUnitId: 1,
            status: true
        })
        const token = jsonwebtoken.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1y' }
        )
        return {
            token, user: { id: user.id, surname: user.surname, email: user.email, businessUnitId: user.businessUnitId }, message: "Authentication successful"
        }
    } catch (error) {
        throw new Error(error.message)
    }
}

const login = async (_, { email, password }) => {
    try {
        const user = await models.User.findOne({
            where: { email },
            include: [
                {
                    model: models.BusinessUnit, as: "businessUnit"
                },
                {
                    model: models.Role,
                    as: 'roles',
                    required: false,
                },
            ]
        })

        if (!user) throw new UserInputError("No user with that email");

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) throw new UserInputError("Incorrect password");

        if (!user.status) throw new UserInputError("This user is not active");

        user.permissions = userPermissions(user.id);

        const userLoginActivity = await models.UserLoginActivity.create({
            userId: user.id
        });

        models.User.update({
            lastLoggedInAt: userLoginActivity.createdAt
        }, {
            where: { id: user.id }
        });

        // return jwt
        const token = jsonwebtoken.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )
        return {
            token, user
        }
    } catch (error) {
        if (error.name === "UserInputError")
            throw new UserInputError(error.message)
        console.log(error)
        throw new Error(error.message)
    }
}

const changePassword = async (_, { oldPassword, newPassword }, { user }) => {

    try {
        const isValidOldPassword = await bcrypt.compare(oldPassword, user.password);
        if (!isValidOldPassword) throw new UserInputError("Incorrect old password");

        if (oldPassword === newPassword) throw new UserInputError("old and new password is same");

        const hashedNewPassword = await bcrypt.hash(newPassword, 10);

        await models.sequelize.transaction(async (tx) => {
            await models.User.update({
                password: hashedNewPassword,
            }, {
                transaction: tx,
                where: { id: user.id },
                returning: true,
                plain: true
            });

            return user;
        })

        // get the auth payload
        const auth = await login(null, { email: user.email, password: newPassword }, { user })

        return auth;
    } catch (error) {
        if (error.name === "UserInputError")
            throw new UserInputError(error.message)
        console.log(error)
        throw new Error(error.message)
    }
}

const assignRole = async (root, { userId, roleId }) => {
    const toBeAssignedUser = await models.User.findByPk(userId);
    if (!toBeAssignedUser) {
        throw new UserInputError(`no record found for the userId: ${userId}`);
    }

    const assigningRole = await models.Role.findByPk(roleId);
    if (!assigningRole) {
        throw new UserInputError(`no record found for the roleId: ${roleId}`);
    }

    try {
        await toBeAssignedUser.setRoles([roleId]);

        const userWithRole = await models.User.findByPk(userId, {
            include: {
                model: models.Role,
                as: 'roles',
                required: true
            }
        });

        return userWithRole;

    } catch (error) {
        throw new Error(error.message)
    }
}

const setNewPassword = async (_, { email }) => {
    const user = await models.User.findOne({
        where: {
            email,
        }
    });
    if (!user) {
        throw new UserInputError(`no user found with email ${email}`)
    }

    const newPassword = Math.random() // Generate random number, eg: 0.123456
        .toString(36) // Convert  to base-36 : "0.4fzyo82mvyr"
        .slice(-8); // Cut off last 8 characters : "yo82mvyr"
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    try {
        await models.User.update({
            password: hashedPassword,
        }, {
            where: { id: user.id },
            returning: true,
            plain: true
        });

        sendMail({
            to: email,
            subject: `Your Password for TCSCAT`,
            text: `Your new Password for TCSCAT is: ${newPassword}`,
            html: `Your new Password for TCSCAT is: <strong>${newPassword}</strong>`,
        })

        return true;
    } catch (error) {
        if (error.name === "UserInputError")
            throw new UserInputError(error.message)
        console.log(error)
        throw new Error(error.message)
    }
}

export default {
    Query: {
        me: getUser,
        user: getUser,
        allUsers: getAllUsers,
    },
    Mutation: {
        createUser,
        updateUser,
        login,
        changePassword,
        assignRole,
        setNewPassword,
    }

}