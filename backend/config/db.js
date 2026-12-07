import mongoose from "mongoose";

async function connectDB() {
    const mongoUri = process.env.MONGO_URI?.trim();
    if (!mongoUri) {
        throw new Error("MONGO_URI is not configured.");
    }

    try {
        await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 });
        console.log("MongoDB Atlas connected");
    } catch (error) {
        const code = error?.cause?.code || error?.code || error?.name || "ConnectionError";
        throw new Error(
            `MongoDB Atlas connection failed (${code}). Check the URI, Atlas availability and access list, and network DNS/firewall settings.`
        );
    }
}
export default connectDB;
