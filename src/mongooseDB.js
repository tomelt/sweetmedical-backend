import mongoose from "mongoose";

export async function connectDB() {

    try {

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("Conectado con la DB \n");

    } catch (error) {

        console.error("Error: No se pudo conectar a la base de mongo \n");

        console.error(error);

        process.exit(1);
    }

}