import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => console.log("Database Connected Successfully!!"));
        await mongoose.connect(`${process.env.MONGOODB_URL}/DisnipHotstar`)
    } catch (error) {
        console.log("Cant ablt to connect with DataBase", error);
    }
}

export default connectDB;