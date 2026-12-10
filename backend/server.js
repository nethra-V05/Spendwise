const express=require("express")
const cors=require("cors")

const connectDB = require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const transactionRoutes = require("./routes/transactionRoutes")
const errorhandlingmiddleware=require("./middleware/errorhandlingmiddleware")
const limiter = require("./middleware/ratelimitmiddleware")
const app=express()
const allowedorigin = [
    "http://localhost:5174",
    
]
const corsOptions={
    origin:function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigin.includes(origin)){
            callback(null,true);
        }else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    method:["GET","POST","PUT","DELETE","PATCH"],
    allowedheader:["content-type","Authorization"]
}
app.use(cors())
app.use(express.json())
app.use(limiter)
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/transactions",transactionRoutes);
app.use(errorhandlingmiddleware);
app.listen(5000,()=>{
    console.log("Surever running on port 5000")
    console.log("Running..")

})