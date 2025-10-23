import { Router } from "express";
import controladorCancion from '../controllers/cancion.controller.js'

const rotuteCanciones = Router();

rotuteCanciones.get('/', controladorCancion.obtenerTodasLasCanciones)
rotuteCanciones.get('/:id', controladorCancion.buscarCancionPorId)
rotuteCanciones.post('/', controladorCancion.crearCancion)
rotuteCanciones.delete('/:id', controladorCancion.eliminarCancion)
rotuteCanciones.put('/:id', controladorCancion.editarCancion)


export default rotuteCanciones