import { Router } from "express"
import * as controller from "./publications.controller.js"

import {
    validateCreatePost,
    validateUpdatePost,
    validateGetPostById
} from "../../middlewares/field-validator.js"

const router = Router()

// Crear publicación
router.post(
    "/",
    validateCreatePost,
    controller.crear
)

// Listar publicaciones
router.get(
    "/",
    controller.listar
)

// Obtener por ID
router.get(
    "/:id",
    validateGetPostById,
    controller.obtener
)

// Actualizar publicación
router.put(
    "/:id",
    validateUpdatePost,
    controller.actualizar
)

// Eliminar publicación
router.delete(
    "/:id",
    validateGetPostById,
    controller.eliminar
)

export default router