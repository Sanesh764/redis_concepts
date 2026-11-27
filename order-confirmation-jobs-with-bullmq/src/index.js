
import express from "express";
import Redis from "ioredis";
import dotenv from 'dotenv';
import  { delay } from "bullmq";
import {emailQueue} from "./queue.js";

dotenv.config();
const app=express();
const port=process.env.PORT;
app.use(express.json());
const redis=new Redis(process.env.REDIS_URL);

app.post("/welcome-email",async(req ,res)=>{
   const job= emailQueue.add(
    "send-welcome-email",
    {
        to:req.body.to,
        name:req.body.name || "Leaner",
    },
    {
        attempts:3,
        backoff:{
            type :"exponential",
            delay:1000,
        }
    }
   );
   res.json({message:"welcome email job added to the queue!",jobId:job.id})
})

app.listen(port,()=>{
    console.log("server is running on port",port);
    
})