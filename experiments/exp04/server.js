// Experiment 4: Basic GraphQL API using express-graphql
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();
const PORT = 4000;

const schema = buildSchema(`
  type Query {
    hello: String
    greet(name: String!): String
  }
`);

const root = {
  hello: () => 'Hello from GraphQL API!',
  greet: ({ name }) => `Hello, ${name}!`
};

app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true
}));

app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
