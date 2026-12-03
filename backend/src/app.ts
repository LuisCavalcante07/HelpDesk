import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.routes.js"
import categoryRoutes from "./routes/category.routes.js"

const app = express();
app.use(cors());
app.use(express.json());

app.use(healthRoutes);
app.use(categoryRoutes);

export default app;