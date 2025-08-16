import { Router } from "express";
import { validation } from "../../middleware/validation.js";
import { authentication } from "../../middleware/authentication.js";
import { borrowTransactionSchema } from "./transaction.validation.js";
import { borrowBook, getUserTransactions, returnBook } from "./transactions.service.js";

const transactionRouter = Router();

transactionRouter.post("/borrow", authentication, validation(borrowTransactionSchema), borrowBook);
transactionRouter.put("/return/:id", authentication, returnBook);
transactionRouter.get("/getuser", authentication, getUserTransactions);
export default transactionRouter;
