import bookModel from "../../DataBase/models/bookModel.js";

export const addBook = async (req, res, next) => {
    const { title, author, publishedYear, availableCopies } = req.body;

    const newBook = await bookModel.create({
        title,
        author,
        publishedYear,
        availableCopies
    });

    return res.status(201).json({
        message: "Book added successfully",
        book: newBook
    });
};




export const listBooks = async (req, res, next) => {
    let { sort } = req.query;

    const validSortFields = ["title", "publishedYear"];
    if (!validSortFields.includes(sort)) {
        sort = "title";
    }

    const books = await bookModel.find().sort({ [sort]: 1 });

    return res.status(200).json({
        message: "Books retrieved successfully",
        count: books.length,
        books
    });
};



export const updateBook = async (req, res, next) => {
    const { id } = req.params;

    const updatedBook = await bookModel.findByIdAndUpdate(
        id,
        req.body,
        { new: true, runValidators: true }
    );

    if (!updatedBook) {
        return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json({
        message: "Book updated successfully",
        book: updatedBook
    });
};




export const deleteBook = async (req, res, next) => {
    const { id } = req.params;

    const deletedBook = await bookModel.findByIdAndDelete(id);

    if (!deletedBook) {
        throw new Error("Book not found", { cause: 404 });

    }

    return res.status(200).json({
        message: "Book deleted successfully",
        book: deletedBook
    });
};
