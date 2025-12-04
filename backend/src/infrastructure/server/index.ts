import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// -----------------------
// Health Check
// -----------------------
app.get("/", (_req, res) => {
  res.send("FuelEU Backend Running 🚢");
});

// -----------------------
// Import Controllers
// -----------------------
import routesController from "../../adapters/inbound/http/routesController";
import complianceController from "../../adapters/inbound/http/complianceController";
import bankingController from "../../adapters/inbound/http/bankingController";
import poolingController from "../../adapters/inbound/http/poolingController"; // ⭐ NEW

// -----------------------
// Register Routes
// -----------------------
app.use("/routes", routesController);
app.use("/compliance", complianceController);
app.use("/banking", bankingController);
app.use("/pooling", poolingController); // ⭐ NEW

// -----------------------
// Start Server
// -----------------------
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
