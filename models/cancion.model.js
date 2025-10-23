import mongoose from "mongoose"

const CancionSchema = mongoose.Schema(
    {
        titulo:{
            type: String,
            required: [true, "Debes ingresar un titulo para la cancion"],
            minlength: [6, "El título debe tener al menos 6 caracteres"],
            maxlength: [255, "El título no puede superar los 255 caracteres"]

        },
        artista:{
            type: String,
            required: [true, "Debes ingresar el nombre del artista de la cancion"],
            minlength: [10, "El nombre del artista debe tener al menos 10 caracteres"],
            maxlength: [255, "El nombre del artista no puede superar los 255 caracteres"]

        },
        anioLanzamiento:{
            type: Number,
            required: [true, "Debes ingresar el año del lanzamiento"],
            validate: {validator: (v) => /^\d{4}$/.test(v), message: "El año de lanzamiento debe tener exactamente 4 dígitos"}
        },
        genero:{
            type: String,
            required: [true, "Debes ingresar el genero de musica"]           
        }

    }, {timestamps:true}


)

const Cancion = mongoose.model("canciones", CancionSchema)

export default Cancion;