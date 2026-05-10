import dotenv from "dotenv";
import app from "./app.js";
import { connectDB } from "./mongooseDB.js";

dotenv.config();

await connectDB();

const port = process.env.PORT || 3000;
const host = process.env.HOST || "localhost";

app.listen(port, host, () => {
  console.log("server listening on port " + port);
});
