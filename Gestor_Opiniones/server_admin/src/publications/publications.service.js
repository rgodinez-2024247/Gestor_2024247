import Publicacion from "./publications.model.js"

export const crearPublicacion = async (data) => {
    return await Publicacion.create(data)
}

export const listarPublicaciones = async () => {
    return await Publicacion.find()
}

export const obtenerPorId = async (id) => {
    return await Publicacion.findById(id)
}

export const actualizarPublicacion = async (id, data) => {
    return await Publicacion.findByIdAndUpdate(id, data, { new: true })
}

export const eliminarPublicacion = async (id) => {
    return await Publicacion.findByIdAndDelete(id)
}