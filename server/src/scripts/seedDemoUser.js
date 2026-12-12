import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../modules/auth/auth.model.js";

const seedDemoUser = async () => {
    try {
        const email = process.env.DEMO_EMAIL
            ?.trim()
            .toLowerCase();

        const password = process.env.DEMO_PASSWORD;

        if (
            !email ||
            !password ||
            password.length < 12 ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            throw new Error(
                "Valid DEMO_EMAIL and DEMO_PASSWORD are required"
            );
        }

        await connectDB();

        const hashedPassword = await bcrypt.hash(password, 12);

        await User.findOneAndUpdate(
            { email },
            {
                email,
                name: "Demo User",
                password: hashedPassword
            },
            {
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        console.log("Demo user created or updated successfully");
    } catch (error) {
        console.error("Demo user setup failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedDemoUser();