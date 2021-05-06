require('dotenv').config()
const { ApolloServer } = require('apollo-server')
// const resolvers = require('./resolvers/resolvers')
const { validateToken } = require("./utils/authService");
import gql from 'graphql-tag';
const typeDefs = require('./typeDefs');
import _ from 'lodash';
import { onError } from "@apollo/client/link/error";
import {
    baseResolver,
    userResolver,
    businessUnitResolver
} from "./resolvers";

const baseTypeDefs = gql`
    scalar Date
    type Query
`

const context = ({ req }) => {
    // console.log("props:::",props)
    // console.log("props2:::",props.res)
    // props.res.statusCode=400
    // props.res.status((e)=>{
    //     console.log(e)
    //     return "ERR_HTTP_INVALID_STATUS_CODE";
    // })
    // const {req}=props;
    if (req.body.query.match("login")) return {};

    const authorizationHeader = req.headers.authorization || '';
    const token = authorizationHeader.split(' ')[1];

    if (!token) throw new Error("Authentication token is required.");

    const user = validateToken(token);

    return { user };
}

const LogPlugin = {
    requestDidStart(requestContext) {
        const start = Date.now()
        let op

        return {
            didResolveOperation(context) {
                op = context.operationName
            },
            willSendResponse(context) {
                const stop = Date.now()
                const elapsed = stop - start
                const size = JSON.stringify(context.response).length * 2
                console.log(
                    `Operation ${op} completed in ${elapsed} ms and returned ${size} bytes`
                )
            },
            didEncounterErrors(context) {
                // console.log("context::::",context)
                // context.response.http.headers.forEach(header => console.log(header));
                console.log("context::::", JSON.stringify(context))
            }
        }
    },
}

const errorLink = onError(({ graphQLErrors, networkError }) => {
    if (graphQLErrors)
        graphQLErrors.map(({ message, locations, path }) =>
            console.log(
                `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`
            )
        );
    if (networkError) console.log(`[Network error]: ${networkError}`);
});

const server = new ApolloServer({
    typeDefs: [baseTypeDefs, ...typeDefs],
    resolvers: _.merge({}, baseResolver, userResolver, businessUnitResolver),
    context,
    introspection: true,
    playground: true,
    debug: false,
    // plugins:[LogPlugin],
    // formatError: (err)=>{
    //     return ({message: "sdfsdfs", statusCode:401})
    // }
    // formatError: (err) => {   
    //     console.log("formatError::::",err)   
    //     // return formatError.getError(err) 
    //     // return { message: err.message, status: 400 };   
    //     return errorLink(err)
    //   },
    // formatResponse: (a)=>{
    //     console.log("formatResponse:::::",a.errors[0].message)
    //     return a;
    // }
})
server.listen({ port: process.env.PORT || 4000 }).then(({ url }) => {
    console.log(`🚀 Server ready at ${url}`);
});
