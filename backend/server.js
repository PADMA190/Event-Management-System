import express from 'express';
import dotenv from 'dotenv';
import cors from "cors";
import connectDB from './src/config/db.js';
import profiles from './src/routes/ProfileRoutes.js';
import events from './src/routes/EventsRoutes.js'

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send("API is running...");
})
app.use("/manage-events/profiles", profiles);
app.use("/manage-events/events", events);

const PORT = process.env.PORT || 4000;
//app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
// Wait for database connection before starting server
const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();