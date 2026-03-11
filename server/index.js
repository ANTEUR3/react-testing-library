
import {studentSchema} from './graphql/schema/student.js'
import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import { loadFilesSync } from "@graphql-tools/load-files";
import path from "path";
import { fileURLToPath } from "url";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
 const typeDefs =mergeTypeDefs([studentSchema])
 const resolvers = mergeResolvers(
  loadFilesSync(path.join(__dirname, "./graphql/resolvers/*.js"))
);

const server =new ApolloServer({
    typeDefs,
    resolvers
}) 

const {url}=await startStandaloneServer(server,{
    listen:{
        port:5000
    },
    context:async()=>{}
})