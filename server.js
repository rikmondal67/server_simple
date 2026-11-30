import express from "express";
import cors from "cors";

const app = express()
app.use(cors());

app.use(express.json())

app.get('/',(req,res)=>{
    res.status(200).json({
        "status":200,
        "data":"server healthy"
    })
})


app.listen(80,()=>{
    console.log("Server is running on port 3000")
})