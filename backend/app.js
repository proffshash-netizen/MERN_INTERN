import express from 'express';
import helmet from 'helmet';
import errorHandler from './middleware/errorHandler.js';
import studentRouter from './route/studentRouter.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';


const app = express();
const allowedOrigins = [
    process.env.FRONTEND_ORIGIN,
    "http://localhost:5173",
    "http://127.0.0.1:5173"
].filter(Boolean);
app.use(cors({origin: allowedOrigins,credentials: true}));

app.use(express.json()) 
app.use(helmet())
app.use(cookieParser())
app.use("/api/students", studentRouter)

app.get('/api/health',(req,res)=>{
    const databaseConnected = mongoose.connection.readyState === 1;
    res.status(databaseConnected ? 200 : 503).json({
        status: databaseConnected ? "ok" : "unavailable",
        database: databaseConnected ? "connected" : "disconnected"
    });
});
app.get('/api/student',(req,res)=>{
    res.json({message:"Student API Route"})
});
app.get('/api/test',(req,res,next)=>{
    next(new Error("Internal Server Error(Demo)"))
})
app.use(errorHandler)
export default app;