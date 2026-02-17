import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import { storeDocument } from "../mongoose/weather/services";

async function dbConnect(): Promise<any | String> {
    const mongoServer = await MongoMemoryServer.create();
    const MONGOIO_URI = mongoServer.getUri();
    await mongoose.disconnect();

    let db = await mongoose.connect (MONGOIO_URI, {
        dbName: "Weather"
    });

    await storeDocument({
        zip: "96815",
        weather: "sunny",
        tempC: "30",
        tempF: "86",
        friends: ["96814", "96826"]
    });

    await storeDocument({
        zip: "96814",
        weather: "cloudy",
        tempC: "25",
        tempF: "77",
        friends: ["96815", "96826"]
    });

    await storeDocument({
        zip: "96826",
        weather: "rainy",
        tempC: "20",
        tempF: "68",
        friends: ["96815", "96814"]
    });
}
export default dbConnect;