import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const MAX_ATTEMPTS = 5;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Retry a few times before giving up, so a brief network or Atlas hiccup while
// Render starts the instance doesn't kill the server with status 1.
const ConnnectDb = async () => {
    mongoose.connection.on("error", (err) =>
        console.error("MongoDB connection error:", err.message)
    );
    mongoose.connection.on("disconnected", () =>
        console.warn("MongoDB disconnected, mongoose will try to reconnect")
    );

    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
        try {
            const connectionIstance = await mongoose.connect(
                `${process.env.DB_URL}${DB_NAME}?retryWrites=true&w=majority`,
                { serverSelectionTimeoutMS: 10000 }
            );
            console.log(
                "Mongo DB connected at host || DB Host:: ",
                connectionIstance.connection.host
            );
            return;
        } catch (error) {
            console.error(
                `MongoDB connection attempt ${attempt}/${MAX_ATTEMPTS} failed:`,
                error.message
            );
            if (attempt === MAX_ATTEMPTS) {
                process.exit(1);
            }
            await sleep(attempt * 3000);
        }
    }
};

export default ConnnectDb;
