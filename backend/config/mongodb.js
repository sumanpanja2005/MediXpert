import mongoose from "mongoose";

const DEFAULT_MONGODB_URI = "mongodb://127.0.0.1:27017/medixpert";

const connectDB = async () => {
    try {
        const options = {
            serverSelectionTimeoutMS: 10000,
            socketTimeoutMS: 45000,
            maxPoolSize: 10,
        };

        mongoose.connection.on("connected", () => {
            console.log("✅ Database Connected Successfully");
        });

        mongoose.connection.on("error", (err) => {
            console.log("❌ Database connection error:", err.message);
        });

        mongoose.connection.on("disconnected", () => {
            console.log("⚠️ Database disconnected");
        });

        const mongoUri = process.env.MONGODB_URI || DEFAULT_MONGODB_URI;

        console.log("🔄 Attempting to connect to MongoDB...");
        console.log("MongoDB URI:", mongoUri.replace(/\/\/.*@/, "//***@"));

        await mongoose.connect(mongoUri, options);
    } catch (error) {
        console.log("❌ MongoDB connection failed:", error.message);

        if (error.message.includes("ECONNREFUSED") || error.message.includes("connect")) {
            console.log("💡 Suggestion: Start local MongoDB (Windows service 'MongoDB' or run mongod)");
            console.log("💡 Default local URI:", DEFAULT_MONGODB_URI);
        } else if (error.message.includes("authentication")) {
            console.log("💡 Suggestion: Check your MongoDB username/password in MONGODB_URI");
        }

        process.exit(1);
    }
};

export default connectDB;
