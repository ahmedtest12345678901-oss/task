import Joi from "joi";

export const addBookSchema = Joi.object({
    title: Joi.string().min(2).max(100).required(),
    author: Joi.string().min(3).max(50).required(),
    publishedYear: Joi.number().integer().min(0).required(),
    availableCopies: Joi.number().integer().min(0).required()
});

export const updateBookSchema = Joi.object({
    title: Joi.string().min(2).max(100),
    author: Joi.string().min(3).max(50),
    publishedYear: Joi.number().integer().min(0),
    availableCopies: Joi.number().integer().min(0)
}).min(1); 