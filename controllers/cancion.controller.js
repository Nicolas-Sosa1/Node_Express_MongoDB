import e from 'express'
import Cancion from '../models/cancion.model.js'

const controladorCancion = {
    obtenerTodasLasCanciones: async (req,res)=>{
        try{
            const listaCanciones = await Cancion.find()
            res.status(200).json(listaCanciones)
        }
        catch(e){
        console.error(`No se pudieron obtener las canciones: ${e.message}`);
        res.status(500).json({ mensaje: "Error al obtener las canciones" });
        }
    },
    buscarCancionPorId: async (req,res) => {

        const id = req.params.id;

        try{
            const cancionId = await Cancion.findById(id)
            if(!cancionId){
                return res.status(404).json({menssaje:'No hay cancion con ese ID'})
            }
            res.status(200).json(cancionId)
        }catch(e){
            res.status(400).json({ mensaje: "Error al buscar la canción", error: e.message });
        }
    },
    crearCancion: async (req,res) =>{

        const {titulo, artista, anioLanzamiento, genero} = req.body;

        if(!titulo || !artista || !anioLanzamiento || !genero){
            return res.status(400).json({menssaje:"Falta una de las entradas"})
        }
        const newCancion ={titulo, artista, anioLanzamiento, genero}

        try{
            const cancionCreada = await Cancion.create(newCancion)
            res.status(201).json(cancionCreada)

        }catch(e){
        console.error(`Error al crear la canción: ${e.message}`);
        res.status(500).json({ mensaje: "No se pudo crear la canción" });

        }
    },
    editarCancion : async(req,res)=>{

        const id = req.params.id;

        const {titulo, artista, anioLanzamiento, genero}= req.body;
        const newData={}

        if(titulo){
            newData.titulo = titulo;
        }
        if(artista){
            newData.artista = artista;
        }
        if(anioLanzamiento){
        newData.anioLanzamiento = anioLanzamiento;
        }
        if(genero){
        newData.genero = genero;
        }

        try{
            const cancionActualizada = await Cancion.findByIdAndUpdate(id, newData, {new:true, runValidators:true})
            
            if(!cancionActualizada){

                return res.status(404).json({ mensaje: "No hay canción con ese ID" })
            }

            res.status(200).json(cancionActualizada)

        }catch(e){

            console.error(`Error al editar canción: ${e.message}`);
            res.status(400).json({ mensaje: "Error al actualizar la canción" });

            }
    }, eliminarCancion: async (req,res)=>{

        const id = req.params.id;

        try{
            const cancionEliminada = await Cancion.findByIdAndDelete(id);

            if(!cancionEliminada){

                return res.status(404).json({menssaje: "La cancion no existe"})
            }
            return res.status(200).json({menssaje:"La cancion se elimino correctamente"})

        }catch(e){

            console.error(`Error al eliminar canción: ${e.message}`);
            res.status(400).json({ mensaje: "Error al eliminar la canción" });

        }

    }
}

export default controladorCancion