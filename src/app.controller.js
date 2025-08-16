

import connectionDB from "./DataBase/connectionDataBase.js"
import bookRouter from "./modules/books/book.controller.js"
import userRouter from "./modules/users/user.controller.js"
import transactionRouter from "./modules/transactions/transactions.controller.js";

const bootstrap = (app, express) => {
    app.use(express.json())


    connectionDB()


    app.use("/users", userRouter)

    app.use("/books", bookRouter)

    app.use("/transactions", transactionRouter)


    app.use("{/*demo}", (req, res, next) => {
        return res.status(404).json({ message: "Error 404 URL Not Found " })
    })



    app.use((req, res, next) => {
        return res.status(err["cause"] || 500).json({ message: error.message, stack: err.stack, error })
    })
}
export default bootstrap