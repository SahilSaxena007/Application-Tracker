import express from "express";
import cors from "cors";
import companyRoutes from "./routes/companies";
import "./services/notifyScheduler";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/companies", companyRoutes);

app.listen(4000, () => {
  console.log("🚀 Backend running on http://localhost:4000");
});
export default app;