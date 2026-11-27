
import express from "express";
import Redis from "ioredis";
import dotenv from 'dotenv';
dotenv.config();
const app=express();
const port=process.env.PORT;
app.use(express.json());
const publisher=new Redis(process.env.REDIS_URL);

app.post("notifications",async(req ,res)=>{
    const payload={
        title:req.body.title || "default title",
        createdAt:new Date().toISOString(),
    };
    const receivers=await publisher.publish("notifications",JSON.stringify(payload));
    res.json({message:`notification sent to ${receivers} subscribers`});
});

app.listen(port,()=>{
    console.log("server is running on port",port);
    
})