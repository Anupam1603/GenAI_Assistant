import express from "express";
import summarizeRoutes from "./routes/summarize.routes.js"

const app = express();

app.use(express.json());

app.use("/api", summarizeRoutes)
app.get("/", (req,res) => {
    res.send("The test working sucessfully....  🚀");
})

export default app;
