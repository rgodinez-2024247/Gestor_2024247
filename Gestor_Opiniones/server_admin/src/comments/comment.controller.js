import Comment from './comment.model.js';
import Publication from '../publications/publications.model.js';

// Crear comentario
export const crearComentario = async (req, res, next) => {
    try {
        const { texto, autor, publicacion } = req.body;

        // Verificar que la publicación exista
        const postExists = await Publication.findById(publicacion);
        if (!postExists) {
            return res.status(404).json({ success: false, message: 'Publicación no encontrada' });
        }

        const comment = new Comment({ texto, autor, publicacion });
        await comment.save();

        res.status(201).json({ success: true, message: 'Comentario creado', comment });
    } catch (error) {
        next(error); // Pasa el error al middleware global
    }
};

// Listar comentarios por publicación
export const listarPorPublicacion = async (req, res, next) => {
    try {
        const { publicacionId } = req.params;
        const comments = await Comment.find({ publicacion: publicacionId }).sort({ fecha: -1 });

        res.status(200).json({ success: true, total: comments.length, comments });
    } catch (error) {
        next(error);
    }
};

export const editarComentario = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { texto, autor } = req.body;

        const comment = await Comment.findById(id);

        if (!comment) {
            return res.status(404).json({ success: false, message: 'Comentario no encontrado' });
        }

        // Validar que es el autor original
        if (comment.autor !== autor) {
            return res.status(403).json({ success: false, message: 'No tienes permisos. Solo el autor puede editar.' });
        }

        comment.texto = texto || comment.texto;
        await comment.save();

        res.status(200).json({ success: true, message: 'Comentario actualizado', comment });
    } catch (error) {
        next(error);
    }
};

// Eliminar comentario (solo autor)
export const eliminarComentario = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { autor } = req.body; 

        const comment = await Comment.findById(id);

        if (!comment) {
            return res.status(404).json({ success: false, message: 'Comentario no encontrado' });
        }

        // Validar que es el autor original
        if (comment.autor !== autor) {
            return res.status(403).json({ success: false, message: 'No tienes permisos. Solo el autor puede eliminar.' });
        }

        await Comment.findByIdAndDelete(id);

        res.status(200).json({ success: true, message: 'Comentario eliminado correctamente' });
    } catch (error) {
        next(error);
    }
};