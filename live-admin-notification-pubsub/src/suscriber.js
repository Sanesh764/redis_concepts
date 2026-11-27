import Redis from "ioredis";

const subscriber=new Redis(process.env.REDIS_URL);
subscriber.subscribe("notifications",(err)=>{
    if(err){
        console.error("failed to subscribe %s ",err.message);
        return;
    }
    console.log("subscribed successfully");
    
});

subscriber.on('message',(channel,message)=>{
    console.log("received on ",channel,":",JSON.parse(message));
    
})