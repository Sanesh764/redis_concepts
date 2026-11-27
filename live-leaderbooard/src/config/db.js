import mongoose from "mongoose";
export  const connectDb=async ()=>{
    const dburl=process.env.MONGODB_URL;
    if(!dburl){
        console.log("please set your mongodb url correct");
        
    }
    try{
        let conn=await mongoose.connect(dburl);
        console.log(`Database connected successfully: ${conn.connection.host}`);
        
    } catch(err){
        console.error("MongoDB connection failed:", err.message);
        process.exit(1);
        
    }
}