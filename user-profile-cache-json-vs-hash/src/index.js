import express from "express";
import dotenv from "dotenv";
import Redis from "ioredis";

const app=express();
app.use(express.json());
dotenv.config();

const port=process.env.PORT;
const redis=new Redis(process.env.REDIS_URL);

app.post("/user/:id/json",async(req ,res)=>{
    await redis.set(`user:${req.params.id}:json`,JSON.stringify(req.body));
    res.json({savedAs:"json"});
});

app.get("/user/:id/json",async(req,res)=>{
    const row=await redis.get(`user:${req.params.id}:json`);
    res.json({user:row? JSON.parse(row) :null});
});

app.post("/user/:id/hash",async(req,res)=>{
    await redis.hset(`user:${req.params.id}:hash`,req.body);
    res.json({savedAs:"hash"});
});

app.get("/user/:id/hash",async(req,res)=>{
    const user=await redis.hgetall(`user:${req.params.id}:hash`);
    res.json({user});
});

app.listen(port,()=>{
    console.log("server is working on port 3000");
    
})