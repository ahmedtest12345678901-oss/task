import Joi from "joi";
import mongoose from "mongoose";

const objectId = (value, helpers) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
        return helpers.error("any.invalid");
    }
    return value;
};

export const borrowTransactionSchema = Joi.object({
    userId: Joi.string().custom(objectId).required(),
    bookId: Joi.string().custom(objectId).required()
});
