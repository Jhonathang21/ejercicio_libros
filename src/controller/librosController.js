import express from 'express';

import {libro} from '../models/libros.models.js';

const router = express.Router();


// Obtener los ítems creados por el usuario autenticado
export const obtenerLibros = async (req, res) => {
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
  };

export const crearLibro = async (req, res) => {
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


};

export const actualizarLibros = async (req, res) => {
    try {
        // Buscamos el item por su ID y lo actualizamos con los nuevos datos
        const updatedlibro = await libro.findByIdAndUpdate(req.params.id, req.body, { new: true });
        // Respondemos con el item actualizado
        res.status(200).json(updatedlibro);
      } catch (error) {
        // Si ocurre un error, respondemos con código 500 y el mensaje de error
        res.status(500).json({ message: error.message });
      }
    };

export const eliminarLibros = async (req, res) => {
    try {
        // Buscamos el item por su ID y lo eliminamos
        await libro.findByIdAndDelete(req.params.id);
        // Respondemos con código 204 (sin contenido)
        res.status(204).json();
      } catch (error) {
        // Si ocurre un error, respondemos con código 500 y el mensaje de error
        res.status(500).json({ message: error.message });
      }
    };