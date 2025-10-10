import express from 'express';
import { config } from 'dotenv';
import routes from './routes/routes.js'
import bodyParser from 'body-parser';
import {conectardb} from './config/db.js'
// import { iniciarServidor } from './config/server.js';
import authRoutes from "./routes/authroute.js";
import cors from 'cors';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);



config()

const app = express()
//manejo de expresiones json
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../public")))

//manejo de rutas
app.use('/libros', routes)
app.use("/auth", authRoutes);

//conexion a la base de datos
conectardb();

//iniciar servidor
// iniciarServidor({
//     app,
//    publicPath: process.env.PUBLIC_PATH,
//    port: process.env.PORT 

// })


    app.get("/", (req, res) =>{
        // const indexpath = path.join(__dirname + `../../../${publicPath}/index.html`)
        // res.sendFile(indexpath)
        // res.sendFile(path.join(publicPath, '../../public/index.html'))
        res.sendFile(path.join(__dirname, "../public/index.html"))
        // console.log(indexpath)
    })



export default app










// app.listen(port, ()=>{
//     console.log(`Servidor ejecutando por el puerto ${port}`)
// })