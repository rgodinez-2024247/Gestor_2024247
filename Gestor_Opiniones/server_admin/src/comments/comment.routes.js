import { Router } from "express"
import * as controller from "./comment.controller.js"

import {
    validateCreateComment,
    validateUpdateComment,
    validateDeleteComment,
    validateGetCommentsByPost
} from "../../middlewares/field-validator.js"

const router = Router()

// Crear comentario
router.post(
    "/",
    validateCreateComment,
    controller.crearComentario
)

// Listar comentarios por publicación
router.get(
    "/publicacion/:publicacionId",
    validateGetCommentsByPost,
    controller.listarPorPublicacion
)

// Editar comentario (solo autor)
router.put(
    "/:id",
    validateUpdateComment,
    controller.editarComentario
)

// Eliminar comentario (solo autor)
router.delete(
    "/:id",
    validateDeleteComment,
    controller.eliminarComentario
)

export default router