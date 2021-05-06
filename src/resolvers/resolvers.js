const bcrypt = require('bcryptjs')
const jsonwebtoken = require('jsonwebtoken')
const models = require('../models')
import { GraphQLScalarType } from 'graphql';
import { Kind } from 'graphql/language';
require('dotenv').config()

const resolvers = {
    Date: new GraphQLScalarType({
        name: 'Date',
        description: 'Date custom scalar type',
        parseValue(value) {
            return new Date(value); // value from the client
        },
        serialize(value) {
            // return value.getTime(); // value sent to the client
            return value.toISOString(); // value sent to the client
        },
        parseLiteral(ast) {
            if (ast.kind === Kind.INT) {
                return parseInt(ast.value, 10); // ast value is always in string format
            }
            return null;
        },
    }),
    Query: {
        async me(_, args, { user }) {
            if (!user) throw new Error('You are not authenticated')
            return await models.User.findByPk(user.id)
        },
        async user(root, { id }, { user }) {
            try {
                if (!user) throw new Error('You are not authenticated!')
                return models.User.findByPk(id)
            } catch (error) {
                throw new Error(error.message)
            }
        },
        async allUsers(root, args, { user }) {
            try {
                if (!user) throw new Error('You are not authenticated!')
                return models.User.findAll()
            } catch (error) {
                throw new Error(error.message)
            }
        },
        // async test(root, args, { user }) {
        //     try {
        //         if (!user) throw new Error('You are not authenticated!')
        //         return models.Test.findAll()
        //     } catch (error) {
        //         throw new Error(error.message)
        //     }
        // },
    },
    Mutation: {
        async registerUser(root, { surname, firstName, fullName, email, password, description }) {
            try {
                const user = await models.User.create({
                    surname,
                    firstName,
                    fullName,
                    email,
                    password: await bcrypt.hash(password, 10),
                    description,
                    businessUnitId: 3,
                    status: true
                })
                const token = jsonwebtoken.sign(
                    { id: user.id, email: user.email },
                    process.env.JWT_SECRET,
                    { expiresIn: '1y' }
                )
                return {
                    token, user:{id: user.id, surname: user.surname, email: user.email, businessUnitId: user.businessUnitId}, message: "Authentication successful"
                }
            } catch (error) {
                throw new Error(error.message)
            }
        },
        async login(_, { email, password }) {
            try {
                const user = await models.User.findOne({ where: { email },
                
                    include: [{ 
                        model: models.BusinessUnit,  as: "businessUnit"
                    }

                ]
                })
                if (!user) {
                    throw new Error('No user with that email')
                }
                const isValid = await bcrypt.compare(password, user.password)
                if (!isValid) {
                    throw new Error('Incorrect password')
                }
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
                throw new Error(error.message)
            }
        },
        async createBusinessUnit(root, { name, geography, fte, description, status, parentBusinessUnitId }) {
            try {
                const businessUnit = await models.BusinessUnit.create({
                    name,
                    geography,
                    fte,
                    description,
                    status,
                    parentBusinessUnitId
                });

                return businessUnit;
            } catch (error) {
                throw new Error(error.message)
            }
        },
    },

}
module.exports = resolvers