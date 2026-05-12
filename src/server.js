import dotenv from "dotenv";
import app from "./app.js";
import { connectDB } from "./mongooseDB.js";

dotenv.config();

await connectDB();

const PORT = process.env.PORT || 3000;

const start = async () => {
  try {
    await MongoDBClient.connect();
    app.listen(PORT, () => {
      console.log("server listening on port " + PORT);
    });
  } catch (error) {
    console.error(error);
  }
};

start();
