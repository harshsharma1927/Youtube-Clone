import dotenv from "dotenv";
dotenv.config({path:'./.env'});
import mongoose from "mongoose";
import connectDB from "./db/index.js";
import {app} from "./app.js";

connectDB()
.then(()=>{
    app.listen(process.env.PORT,()=>{
        console.log(`\nServer is running on PORT: ${process.env.PORT}\n`);
    })
})
.catch((error)=>{
    console.log("ERROR:",error);
});