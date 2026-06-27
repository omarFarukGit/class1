import express from "express";
import "dotenv/config";
import { getAllUser } from "./controller/user.controller.js";
import { userRoutes } from "./routes/user.route.js";
const app = express();
const port = 3000;

//models

app.use("/api", userRoutes);


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

// get post put pactch deleted
