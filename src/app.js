import express from 'express';
import { config } from 'dotenv';
import routes from './routes/routes.js'
import bodyParser from 'body-parser';
import {conectardb} from './config/db.js'
import { iniciarServidor } from './config/server.js';
import authRoutes from "./routes/authroute.js";
import cors from 'cors';



config()

const app = express()
//manejo de expresiones json
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

//manejo de rutas
app.use('/libros', routes)
app.use("/auth", authRoutes);

//conexion a la base de datos
conectardb();

//iniciar servidor
iniciarServidor({
    app,
   publicPath: process.env.PUBLIC_PATH,
   port: process.env.PORT 

})

export default app;












// app.listen(port, ()=>{
//     console.log(`Servidor ejecutando por el puerto ${port}`)
// })