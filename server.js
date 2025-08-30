import express from "express";
import mongoose from "mongoose";
import { config } from "dotenv";
import userRouter from './Routes/user.js'
import productRouter from './Routes/product.js'
import cartRouter from './Routes/cart.js'

// .env setup
config({ path: ".env" });

const app = express();

// Middleware to parse JSON
app.use(express.json());

//user router
app.use('/api/user',userRouter)

//product  router
app.use('/api/product',productRouter)

//cart router
app.use('/api/cart',cartRouter)


// Home route
app.get("/", (req, res) => {
  res.json({ message: "This is home route working" });
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URL, {
    dbName: "Ecommerce",  // ✅ only needed if DB name not in URI
    // useNewUrlParser: true,
    // useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDb Connected..!"))
  .catch((err) => console.log("MongoDB connection error:", err.message));

// Start Server
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server is running on port ${port}`));

