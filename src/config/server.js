import express from 'express';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const iniciarServidor = (opcion) => {
    const {app, port, publicPath='public'} = opcion
  
    console.log(publicPath)

    app.use(express.static(publicPath));

    app.get("/", (req, res) =>{
        // const indexpath = path.join(__dirname + `../../../${publicPath}/index.html`)
        // res.sendFile(indexpath)
        res.sendFile(path.join(publicPath, '../../public/index.html'))
        // console.log(indexpath)
    })

    app.listen(port, ()=> {
        console.log(`Servidor web servidor por el puerto ${port}`)
    })
}

