"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.booksRoute = void 0;
const books_model_1 = require("../models/books.model");
const express_1 = __importDefault(require("express"));
const borrow_model_1 = require("../models/borrow.model");
const asyncHandler_1 = require("../middlewear/asyncHandler");
exports.booksRoute = express_1.default.Router();
// create Book details
exports.booksRoute.post('/books', (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const body = req.body;
    const data = await books_model_1.Book.create(body);
    res.status(201).json({
        success: true,
        message: "Book Created Successfully",
        data
    });
}));
//get all Books
exports.booksRoute.get("/books", (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { filter, sortBy = "createdAt", sort = "asc", limit = 10 } = req.query;
    // filter data by genre short data asc desc and set data limit to 10;
    const data = await books_model_1.Book.find(filter ? { genre: filter.toString().toUpperCase() } : {})
        .sort({ [sortBy.toString()]: sort === "asc" ? 1 : -1 })
        .limit(Number(limit));
    res.status(200).json({
        success: true,
        message: "Books retrieved successfully",
        data
    });
}));
// Get Single book
exports.booksRoute.get("/books/:bookId", (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const bookId = req.params.bookId;
    const data = await books_model_1.Book.findById(bookId);
    if (!data) {
        return res.status(404).json({
            success: false,
            message: "Book Not Found"
        });
    }
    res.status(200).json({
        success: true,
        message: "Book retrieved successfully",
        data
    });
}));
// Update A Book
exports.booksRoute.put("/books/:bookId", (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const bookId = req.params.bookId;
    const updatedBody = req.body;
    const data = await books_model_1.Book.findByIdAndUpdate(bookId, updatedBody, { new: true });
    if (!data) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }
    res.status(200).json({
        success: true,
        message: "Book Updated successfully",
        data
    });
}));
// Delete A Book
exports.booksRoute.delete("/books/:bookId", (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const bookId = req.params.bookId;
    const data = await books_model_1.Book.findByIdAndDelete(bookId);
    res.status(data ? 200 : 404).json({
        success: !!data,
        message: data ? "Book Deleted successfully" : "Book Not Found",
        data: null
    });
}));
// Borrow A Book
exports.booksRoute.post("/borrow", (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { book: bookId, quantity, dueDate } = req.body;
    const book = await books_model_1.Book.findOneAndUpdate({ _id: bookId, copies: { $gte: quantity } }, { $inc: { copies: -quantity } }, { new: true });
    if (!book)
        return res.status(400).json({
            success: false,
            message: "Book not available or insufficient copies",
            data: null
        });
    await book.updateAvailability();
    const borrow = await borrow_model_1.Borrow.create({ book: bookId, quantity, dueDate });
    res.json({
        success: true,
        message: "Book borrowed successfully",
        data: borrow
    });
}));
// Borrowed book details
exports.booksRoute.get("/borrow", (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const data = await borrow_model_1.Borrow.aggregate([
        { $group: { _id: "$book", totalQuantity: { $sum: "$quantity" } } },
        {
            $lookup: {
                from: "books",
                localField: "_id",
                foreignField: "_id",
                as: "bookDetails"
            }
        },
        { $unwind: "$bookDetails" },
        {
            $project: {
                _id: 0,
                book: { title: "$bookDetails.title", isbn: "$bookDetails.isbn" },
                totalQuantity: 1
            }
        }
    ]);
    res.status(200).json({
        success: true,
        message: "Borrowed books summary retrieved successfully",
        data
    });
}));
//# sourceMappingURL=books.controller.js.map