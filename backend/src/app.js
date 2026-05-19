import express from "express"
import cookieParser from "cookie-parser";
import morgan from "morgan";
import authRouter from "./routes/auth.routes.js"

const app = express()
// middlewares 
app.use(cookieParser())
app.use(express.json())
app.use(morgan())
app.use(express.urlencoded({extended:true}))

//testing route
app.get("/",(req,res)=>{
res.send("Snitch testing route")
});
// routes
app.get("/api/auth",authRouter)

export default app