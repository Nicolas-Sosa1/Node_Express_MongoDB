import express from 'express'
import connectToDb from './config/databaseConnect.js';
import dotnev from 'dotenv'
import rotuteCanciones from "./routes/cancion.routes.js";

dotnev.config();

const app = express();
const PORT = process.env.PORT2 || 8080;

//MIDDLEWARE
app.use(express.json())
app.use(express.urlencoded({extended:true}))

connectToDb();

app.use("/api/canciones", rotuteCanciones);


app.listen(PORT,()=>{
    console.log(`The server is up and runing on port ${PORT}`)
    })
