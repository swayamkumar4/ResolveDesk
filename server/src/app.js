import express from "express";
import cors from "cors";
import incidentRoutes from "./modules/incidents/incident.routes.js";
import dashboardRoutes from "./modules/dashboard/dashboard.routes.js";
import { notFound, errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "ResolveDesk API is running"
    });
});

app.use("/api/incidents", incidentRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;