// 📁 src/index.js

import express from "express";
import dotenv from "dotenv";
dotenv.config();

import router from "./routes/index.js";
import router2 from "./routes/tenant/index.js";
import { errorHandler, notFound } from "./middlewares/error.middleware.js";
import { initGlobalDb } from "./config/globalDb.js";
import helmet from "helmet";
await initGlobalDb();
console.log("✅ Global models synced");
const app = express();
app.use(express.json());
app.use(helmet());

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        frameAncestors: ["'self'", "http://localhost:5173"], // allow embedding from frontend
      },
    },
  })
);
app.get("/", (req, res) => {
  res.json({ message: "Working like wow!" });
});

app.use("/api", router);
app.use("/api/tenant", router2);

// Middlewares
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}/`);
});
