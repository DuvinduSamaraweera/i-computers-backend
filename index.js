import express from 'express';
import mongoose from 'mongoose'; 
import userRouter from './routes/userRouter.js';
import jwt from 'jsonwebtoken';
import productRouter from './routes/productRouter.js';

const mangoURI = "mongodb+srv://admin:1234@cluster0.y8pvpw5.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
mongoose.connect(mangoURI).then(()=>{
    console.log("MongoDB connected")
}).catch((err)=>{
    console.log("MongoDB connection error: ", err)
})

const app = express();
app.use(express.json());

app.use(
    (req,res,next)=>{
        const authorizationHeader = req.header("Authorization");
        if(authorizationHeader != null){
            const token = authorizationHeader.replace("Bearer ", "");//Get token only
            console.log(token);
        jwt.verify(token, "secretKey96$2025", (err,content)=>{
            if(content == null){                                 //Decrypt
                console.log("Invalid token");                           
                 return res.json({message: "Invalid token"});
                
            } else { //if content is okay
            console.log(content);
        req.user = content //Add content to request object
        next();
    }})
        
    }else{
        req.user = null; 
        next();
    }
}
)


app.use("/users", userRouter);
app.use("/products", productRouter);




app.listen(5000,
    ()=>{
        console.log("Server is running")
 }
)