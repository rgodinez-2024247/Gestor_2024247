import { Schema, model } from "mongoose";

const CommentSchema = new Schema(
    {
        texto: {
            type: String,
            required: [true, 'El texto del comentario es obligatorio'],
            trim: true
        },
        autor: {
            type: String, 
            required: [true, 'El autor es obligatorio'],
            trim: true
        },
        publicacion: {
            type: Schema.Types.ObjectId,
            ref: 'Publication',
            required: [true, 'El ID de la publicación es obligatorio']
        },
        fecha: {
            type: Date,
            default: Date.now
        }
    },
    {
        versionKey: false
    }
);

export default model("Comment", CommentSchema);