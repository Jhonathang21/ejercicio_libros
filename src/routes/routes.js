import express from 'express';
import { obtenerLibros, crearLibro, actualizarLibros, eliminarLibros} from '../controller/librosController.js';

const router = express.Router();

//middleware

router.get('/', obtenerLibros);
router.post('/', crearLibro);
router.put('/:id', actualizarLibros);
router.delete('/:id', eliminarLibros);

export default router;