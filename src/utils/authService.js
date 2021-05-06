const jwt = require('jsonwebtoken');
const models = require('../models');
import { AuthenticationError } from "apollo-server";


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
    validateToken: async token => {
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
            })
            return user;
        } catch (e) {
            throw new AuthenticationError('Authentication token is invalid.');
        }
    }
}