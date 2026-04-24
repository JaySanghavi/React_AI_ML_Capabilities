const { ApolloServer, gql } = require("apollo-server")

const typeDefs = gql`

 type Detection {

  label:String
  confidence:Float

 }

 type Query {

  detections:[Detection]

 }

`

const resolvers = {

 Query:{

  detections:()=>[
    {label:"person",confidence:0.95},
    {label:"car",confidence:0.88}
  ]

 }

}

const server = new ApolloServer({
 typeDefs,
 resolvers
})

server.listen(4000).then(({url})=>{
 console.log(`GraphQL running at ${url}`)
})