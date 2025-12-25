import express from "express";
import connectDB from "./config/db";
import logger from "./middlewares/logger.middleware";
import userRoutes from "./routes/user.routes";
import productRoutes from "./routes/product.routes";

const app = express();

app.use(express.json());
app.use(logger);

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

connectDB();

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
