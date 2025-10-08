import mongoose from "mongoose";

const libroSchema = new mongoose.Schema({
    titulo: {type:String, required: true},
    autor: {type:String, required: true},
    genero: {type:String, required: true},
    aniodepublicacion: {type:String, required: true},
    idioma: {type:String, required: true},
});

export const libro = mongoose.model("libro", libroSchema);