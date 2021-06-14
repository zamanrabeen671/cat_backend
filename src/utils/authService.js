const jwt = require('jsonwebtoken');
const models = require('../models');
import { AuthenticationError, UserInputError } from "apollo-server";


module.exports = {
    authenticate: (email, password) => {
        let user;

        // Implement the credential validation however you'd like.
        if (email.length && password.length) {
            user = {
                id: 1,
                roles: ["admin"]
            }
        }

        if (!user) throw new Error("Invalid credentials.");

        return jwt.sign(user, process.env.JWT_SECRET);
    },
    validateToken: async (token, impersonateId) => {
        let impersonateUser;
        try {
            const { id, roles } = jwt.verify(token, process.env.JWT_SECRET);
            const user = await models.User.findByPk(id, {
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

            if (!user.status)
                throw new AuthenticationError("This user is not active")

            if (user && user.isSuperAdmin && impersonateId) {
                if (isNaN(impersonateId)) {
                    throw new UserInputError('Invalid impersonate user');
                }
                impersonateUser = await models.User.findByPk(impersonateId, {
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
                if (!impersonateUser)
                    throw new UserInputError('impersonate user not found');

                if (!impersonateUser.status)
                    throw new AuthenticationError("The impersonate user is not active");

                if (!impersonateUser.isManagedService)
                    throw new AuthenticationError("only managed service users can be impersonated");
            }

            return impersonateUser || user;
        } catch (error) {
            console.log(error)
            if (error.name === "UserInputError")
                throw new UserInputError(error.message)
            else if (error.name === "AuthenticationError")
                throw new AuthenticationError(error.message)
            throw new AuthenticationError('Authentication token is invalid.');
        }
    }
}