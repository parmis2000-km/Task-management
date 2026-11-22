import { MongoClient } from "mongodb";

const mongoClient = new MongoClient(process.env.MONGO_URI_STRING);


// let mongoClientPromise;

// if (process.env.NODE_ENV === "development") {
//   if (!global._mongoClientPromise) {
//     global._mongoClientPromise = mongoClient.connect();
//   }

//   mongoClientPromise = global._mongoClientPromise;
// } else {
//   mongoClientPromise = mongoClient.connect();
// }

async function getDatabase() {
  const client = await mongoClient.connect();

  return client.db(process.env.MONGO_DB_NAME);
}

const mongo = getDatabase();

export default mongo;

