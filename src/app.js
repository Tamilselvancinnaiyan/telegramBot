import express from "express";
import cors from "cors";
import morgan from "morgan";
import { config } from "./config/env.js";
import routes from "./routes/index.js";
import errorHandler from "./middlewares/errorHandler.js";
import { handleWebhook } from "./controllers/webhook.controller.js";


const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api", routes);
app.post("/webhook", handleWebhook);

app.get("/", (req, res) => {
  res.send(" Express server is running...");
});


app.use(errorHandler);

export default app;
