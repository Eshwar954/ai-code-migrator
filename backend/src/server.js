import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import migrateRoutes from "./routes/migrate.routes.js";


const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api/migrate", migrateRoutes);

// health check (optional but smart)
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
