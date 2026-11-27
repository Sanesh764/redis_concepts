
import express from "express";
import Redis from "ioredis";
import dotenv from 'dotenv';

dotenv.config();
const app=express();
const port=process.env.PORT;
app.use(express.json());
const redis=new Redis(process.env.REDIS_URL);

const QUEUE_KEY='queue:emails';

app.post("/emails",async(req ,res)=>{
    const job={
        to:req.body.to,
        subject:req.body.subject || "No subject",
        body:req.body.body || "No content",
        createdAt:new Date().toDateString()
    }
    await redis.lpush(QUEUE_KEY,JSON.stringify(job));
    res.json({queued:true,job});

});

app.get("/emails/process-one",async(req,res)=>{
    const rowJob=await redis.rpop(QUEUE_KEY);
    if(!rowJob){
        return res.json({message:"No jobs in the queue"});
    }
    const job=JSON.parse(rowJob);
    //simulatd email sending
    res.json({message:"email sent",job});
});

app.listen(port,()=>{
    console.log("server is running on port ",port);
    
})