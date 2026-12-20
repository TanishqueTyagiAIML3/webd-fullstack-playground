
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Step 1: Create GraphQL Schema
const schema = buildSchema(`
    type Query {
        hello: String
        student: String
    }
`);

// Step 2: Create Resolver Functions
const root = {
    hello: () => {
        return "Hello GraphQL!";
    },

    student: () => {
        return "My name is Rahul";
    }
};

// Step 3: Create GraphQL API
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Step 4: Start Server
app.listen(3050, () => {
    console.log("Server running on http://localhost:3050/graphql");
});
