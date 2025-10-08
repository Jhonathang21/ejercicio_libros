import express from 'express';
import { config } from 'dotenv';
import librorouter from './routes/routes.js'
import bodyParser from 'body-parser';
import {conectardb} from './config/db.js'
import { iniciarServidor } from './config/server.js';


config()

const app = express()

app.use(bodyParser.json());

app.use(express.json());
app.use('/libros', librorouter)

conectardb();



iniciarServidor({
    app,
   publicPath: process.env.PUBLIC_PATH,
   port: process.env.PORT 

})








// app.listen(port, ()=>{
//     console.log(`Servidor ejecutando por el puerto ${port}`)
// })