import express from "express";
import cors from "cors";
import connectdb from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/user.routes.js";
import cartRouter from "./routes/cart.routes.js";
import orderRouter from "./routes/order.routes.js";
import dotenv from "dotenv";

dotenv.config();
// app congif
const app = express();
const PORT = 4000;

// middleware
app.use(express.json());
app.use(cors());

// db connection
connectdb(process.env.DB);

// api endpoint

app.use("/api/food", foodRouter);
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/images", express.static("uploads"));

app.get("/", (req, res) => {
  res.send("api working");
});

app.listen(PORT, () => {
  console.log(`server runing on port ${PORT}`);
});
