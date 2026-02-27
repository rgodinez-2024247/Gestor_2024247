import { body, param } from "express-validator"
import { checkValidators } from "./check-validators.js"

// Validaciones para crear publicación
export const validateCreatePost = [
  body("titulo")
    .trim()
    .notEmpty()
    .withMessage("El título es obligatorio")
    .isLength({ min: 3, max: 150 })
    .withMessage("El título debe tener entre 3 y 150 caracteres"),

  body("categoria")
    .trim()
    .notEmpty()
    .withMessage("La categoría es obligatoria")
    .isLength({ min: 3, max: 100 })
    .withMessage("La categoría debe tener entre 3 y 100 caracteres"),

  body("texto")
    .trim()
    .notEmpty()
    .withMessage("El texto es obligatorio")
    .isLength({ min: 10 })
    .withMessage("El texto debe tener al menos 10 caracteres"),

  body("autor")
    .trim()
    .notEmpty()
    .withMessage("El autor es obligatorio")
    .isLength({ min: 2, max: 100 })
    .withMessage("El nombre del autor debe tener entre 2 y 100 caracteres"),

  checkValidators,
]
// Validaciones para actualizar publicación
export const validateUpdatePost = [
  param("id")
    .isMongoId()
    .withMessage("El ID debe ser un ObjectId válido"),

  body("titulo")
    .optional()
    .trim()
    .isLength({ min: 3, max: 150 })
    .withMessage("El título debe tener entre 3 y 150 caracteres"),

  body("categoria")
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage("La categoría debe tener entre 3 y 100 caracteres"),

  body("texto")
    .optional()
    .trim()
    .isLength({ min: 10 })
    .withMessage("El texto debe tener al menos 10 caracteres"),

  body("autor")
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("El autor debe tener entre 2 y 100 caracteres"),
  checkValidators,
]
// Validación para obtener publicación por ID
export const validateGetPostById = [
  param("id")
    .isMongoId()
    .withMessage("El ID debe ser un ObjectId válido"),
  checkValidators,
]