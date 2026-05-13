import express from "express";
import cors from "cors";
import mainRouter from "./routes";

const app = express();
const PORT = 8000;

app.use(express.json());

app.use("/api/v1", mainRouter)

app.listen(PORT, () => {
    console.log("Server is running on PORT: 8000")
});

