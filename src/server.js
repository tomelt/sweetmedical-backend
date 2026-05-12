import "dotenv/config";
import app from "./app.js";
import { MongoDBClient } from "./config/database.js";


const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "localhost";

const start = async () => {
  try {
    await MongoDBClient.connect();
      console.log("MongoDB connected");


    app.listen(PORT, HOST, () => {
      console.log("server listening on port " + PORT);
    });

  } catch (error) {
    console.error(error);
  }
};

start();