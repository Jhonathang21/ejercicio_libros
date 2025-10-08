import express from 'express';

import {libro} from '../models/libros.models.js';

const router = express.Router();

//middleware




router.get('/', async(req, res)=>{
    try{
        const libros = await libro.find();
        if (libros.length==0){
            return res.status(204).json({
                message: 'No se encontraron libros en la base de datos'
            });
        }
        res.json(libros)
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
    
})


router.post('/', async(req, res)=>{
    const {  titulo, autor, genero, aniodepublicacion, idioma } =req?.body;
    if(!titulo || !autor || !genero || !aniodepublicacion || !idioma){
        return res.status(400).json({
            message: "Los campos son obligatorios"
        });
    }

    const libros = new libro({
        titulo,
        autor,
        genero,
        aniodepublicacion,
        idioma

    });

    try{
        const nuevolibro = await libros.save();
        res.status(201).json({
            nuevolibro
        })
    }catch(error){
        res.status(400).json({message: error.message})
    }



})

export default router;