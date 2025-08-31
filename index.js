import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/connectDB.js";
import userRouter from "./router/userRouter.js";
import crudRouter from "./router/crudRouter.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT;

app.use(express.json());
connectDB();

app.get("/", (req, res) => {
  res.send("Hello world");
});

app.use("/api/auth", userRouter);
app.use("/api/profile", crudRouter)

app.listen(PORT, () => {
  console.log("Server is live at port: ", PORT);
});
