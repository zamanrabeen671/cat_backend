require('dotenv').config();
const { ApolloServer } = require('apollo-server');
const { validateToken } = require("./utils/authService");
import gql from 'graphql-tag';
const typeDefs = require('./typeDefs');
import _ from 'lodash';
import {
    baseResolver,
    userResolver,
    roleResolver,
    permissionResolver,
    businessUnitResolver,
    userLoginActivityResolver,
    masterDataResolver,
    masterDataValueResolver,
    projectResolver,
    changeAssessmentResolver,
    assessmentSectionResolver,
    assessmentTypeResolver,
    assessmentSubTypeResolver,
    assessmentValueResolver,
    smeRequirementsResolver,
    milestoneResolver,
    faqResolver,
} from "./resolvers";
import { AuthenticationError } from "apollo-server";


const env = process.env.NODE_ENV || 'development';

const baseTypeDefs = gql`
    scalar Date
    scalar Void
    type Query
    enum Risk {
        H
        M
        L
    }
    enum Significance {
        H
        M
        L
        N
    }
`

const context = async ({ req }) => {
    console.log("request_url:", req.headers)
    if (req.body.query.match("login") || req.body.query.match("setNewPassword")) return {};
    // if (req.body.query.match("IntrospectionQuery")) return {};
    // console.log(req.body.query)

    const authorizationHeader = req.headers.authorization || '';
    const impersonate_id = req.headers.impersonate_id;
    const token = authorizationHeader.split(' ')[1];

    if (!token) throw new AuthenticationError("Authentication token is required.")
    // throw new Error("Authentication token is required.");

    const user = await validateToken(token, impersonate_id);

    return { user };
}

const server = new ApolloServer({
    typeDefs: [baseTypeDefs, ...typeDefs],
    resolvers: _.merge({}, baseResolver, userResolver, roleResolver, permissionResolver, businessUnitResolver, userLoginActivityResolver, masterDataResolver, masterDataValueResolver, projectResolver, changeAssessmentResolver, assessmentSectionResolver, assessmentTypeResolver, assessmentSubTypeResolver, assessmentValueResolver, smeRequirementsResolver, milestoneResolver, faqResolver),
    context,
    introspection: true,
    playground: true,
    debug: false,
})

server.listen({ port: process.env.PORT || 4000, host: '0.0.0.0' }).then(({ url }) => {
    console.log(`🚀 Server ready at ${url}`);
});