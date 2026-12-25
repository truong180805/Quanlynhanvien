const http = require("http");
const path = require("path");
const { postgraphile } = require("postgraphile");

// Tái sử dụng cấu hình database của Sequelize
const { development: db } = require("./config/config");

const pgConfig = {
  host: db.host,
  port: db.port,
  database: db.database,
  user: db.username,
  password: db.password,
  max: 5,
};

const options = {
  graphiql: true,
  enhanceGraphiql: true,

  watchPg: false,
  ignoreRBAC: false,
  ignoreIndexes: true,

  disableDefaultMutations: false,

  exportGqlSchemaPath: path.join(
    __dirname,
    "schema.graphql"
  ),
};

const graphqlMiddleware = postgraphile(
  pgConfig,
  "public",
  options
);

const PORT = 5000;

const server = http.createServer(graphqlMiddleware);

server.listen(PORT, "127.0.0.1", () => {
  console.log(`GraphQL: http://127.0.0.1:${PORT}/graphql`);
  console.log(`GraphiQL: http://127.0.0.1:${PORT}/graphiql`);
});