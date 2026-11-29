import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import contactRoutes from "./routes/contactRoutes.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/", contactRoutes);

app.use(express.static("../frontend"));

mongoose.connect(process.env.MONGO_URL)
.then(()=>{
   console.log("MongoDB Connected");

})
.catch((error =>{
    console.log("MongoDB is not connected.")
}))

app.listen(5000, ()=>{
    console.log("Server is running on Port 5000.")
})