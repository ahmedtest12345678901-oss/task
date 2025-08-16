import { Router } from "express";
import { addBook, deleteBook, listBooks, updateBook } from "./book.service.js";
import { validation } from "../../middleware/validation.js";
import { addBookSchema, updateBookSchema } from "./book.validation.js";
import { authentication } from "../../middleware/authentication.js";

const bookRouter = Router();

bookRouter.post("/", authentication, validation(addBookSchema), addBook);
bookRouter.get("/", authentication, listBooks);
bookRouter.put("/booksUpdate/:id", authentication, validation(updateBookSchema), updateBook);
bookRouter.delete("/deleteBooks/:id", authentication, deleteBook);
export default bookRouter;
