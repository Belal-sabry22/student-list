import express from "express";
import mongoose from "mongoose";    
import studentRouter from "./routers/students.js";
import cors from "cors";
const app = express();
const port = 5000;


// Enable CORS for all routes
app.use(cors({
    origin: " http://localhost:5173"
})); 
// Middleware to parse JSON bodies

app.use(express.json());

// Connect to MongoDB
const MONGODB_URI = "mongodb://localhost:27017/students";

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log("✅ Connected to MongoDB");



        app.use("/students", studentRouter)
        // Start the server only after successful DB connection
        app.listen(port, () => {
            console.log(`🚀 Server is running on http://localhost:${port}`);
        });
    })
    .catch((error) => {
        console.error("❌ Failed to connect to MongoDB:", error);
        process.exit(1);
    });



