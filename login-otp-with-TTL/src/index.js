
import express from "express";
import mongoose from "mongoose";
import Redis from "ioredis";
import dotenv from 'dotenv';

dotenv.config();
const app=express();
const port=process.env.PORT;
app.use(express.json());
const redis=new Redis(process.env.REDIS_URL);

function otpKey(phone){
    return `otp ${phone}`;
}

app.post("/otp",async(req,res)=>{
    const {phone}=req.body;
    const otp=Math.floor(100000+Math.random()*900000).toString();

    await redis.set(otpKey(phone),otp,'EX',60);//otp valid 30s sec
    res.json({message:"otp sent",otp});
});

app.post("/otp/verify",async(req,res)=>{
    const {phone,otp}=req.body;
    const savedOtp=await redis.get(otpKey(phone));

    if(!savedOtp){
        return res.status(400).json({
            message:"otp expired or not found"
        });
    }
    if(savedOtp!=otp){
        return res.status(400).json({message:"invalid otp"});
    }

    await redis.del(otpKey(phone));

    res.json({message:"otp verification successflly"});
});

app.get("/otp/:phone/ttl",async(req,res)=>{
    const ttl=await redis.ttl(otpKey(req.params.phone));
    res.json({ttl});
});

app.listen(port,()=>{
    console.log("server is running on port 3000");
    
})