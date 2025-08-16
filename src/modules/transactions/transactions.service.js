import bookModel from "../../DataBase/models/bookModel.js";
import transactionModel from "../../DataBase/models/transactionModel.js";

export const borrowBook = async (req, res, next) => {
    const { userId, bookId } = req.body;

    const book = await bookModel.findById(bookId);
    if (!book) {
        throw new Error("Book not found", { cause: 404 });

    }


    if (book.availableCopies <= 0) {
        throw new Error("No available copies", { cause: 400 });

    }


    const transaction = await transactionModel.create({
        userId,
        bookId,
        status: "borrowed"
    });

    book.availableCopies -= 1;
    await book.save();

    return res.status(201).json({
        message: "Book borrowed successfully",
        transaction
    });
};


export const returnBook = async (req, res, next) => {
    const { id } = req.params;

    const transaction = await transactionModel.findById(id);
    if (!transaction) {
        throw new Error("Transaction not found", { cause: 404 });

    }

    if (transaction.status === "returned") {
        throw new Error("Book already returned", { cause: 409 });

    }

    transaction.status = "returned";
    transaction.returnedAt = new Date();
    await transaction.save();

    const book = await bookModel.findById(transaction.bookId);
    if (book) {
        book.availableCopies += 1;
        await book.save();
    }

    return res.status(200).json({
        message: "Book returned successfully",
        transaction
    });
};


export const getUserTransactions = async (req, res, next) => {
   
        const userId = req.user._id;

        const transactions = await transactionModel
            .find({ userId })
            .populate("bookId", "title author publishedYear");

        return res.status(200).json({
            message: "User transactions retrieved successfully",
            count: transactions.length,
            transactions
        });
  
};
