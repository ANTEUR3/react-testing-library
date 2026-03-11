export const studentSchema = `#graphql 
 type Student{
 id:String!
 name:String!
 email:String!
 }

 type Query{
   students:[Student!]!
 }
`;
