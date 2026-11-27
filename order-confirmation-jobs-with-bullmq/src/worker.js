
import {Job, Worker} from "bullmq";
import {connection} from "./index.js";
const worker=new Worker(
    'emails',
    async (job)=>{
        console.log("processing email job...",Job.id ,Job.name,Job.data)
        await new Promise((resolve)=>setTimeout(resolve,1500)),
        console.log("email job completed!",Job.id ,Job.name,Job.data)
    },
    {connection}
)

worker.on("completed",(job)=>{
    console.log('job completed!',Job.id ,Job.name,Job.data);
});
worker.on("failed",(job,err)=>{
    console.log("job failed",Job.id ,Job.name,Job.data);
});