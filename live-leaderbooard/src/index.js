
import express from "express";
import mongoose from "mongoose";
import Redis from "ioredis";
import dotenv from "dotenv";
import {connectDb} from "./config/db.js";
dotenv.config();

const port=process.env.PORT;
const app=express();
app.use(express.json());

connectDb();
const redis=new Redis(process.env.REDIS_URL);

app.post("/post/:id/view",async(req ,res)=>{//increment view count of a post

});

app.post("/leaderboard/score",async(req ,res)=>{//add points to a user score

});

app.get("/leaderboard",async(req ,res)=>{//get top 1- leaders

});

app.get("/leaderboard/:userid/rank",async(req ,res)=>{//get a rank of user

});

app.listen(port,()=>{
    console.log("server is working on port 3000");
    
})