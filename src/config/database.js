import mongoose from 'mongoose';

//CONEXION A LA BASE DE DATOS

export class MongoDBClient {
  static async connect() {
    await mongoose.connect(process.env.MONGODB_URI);
  }
}