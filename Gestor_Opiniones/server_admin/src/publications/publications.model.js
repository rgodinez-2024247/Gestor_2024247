import { Schema, model } from "mongoose"

const PublicationSchema = new Schema(
    {
        titulo: {
            type: String,
            required: true,
            trim: true
        },
        categoria: {
            type: String,
            required: true,
            trim: true
        },
        texto: {
            type: String,
            required: true
        },
        autor: {
            type: String,
            required: true,
            trim: true
        },
        fecha: {
            type: Date,
            default: Date.now
        }
    },
    {
        versionKey: false
    }
)

export default model("Publication", PublicationSchema)