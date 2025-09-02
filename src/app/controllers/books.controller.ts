import { Request, Response } from "express";
import { Book } from "../models/books.model";
import express from "express"
import { Borrow } from "../models/borrow.model";
import { asyncHandler } from "../middlewear/asyncHandler";
export const booksRoute = express.Router()

// create Book details

booksRoute.post('/books', asyncHandler(async (req: Request, res: Response) => {

    const body = req.body;
    const data = await Book.create(body);

    res.status(201).json({
        success: true,
        message: "Book Created Successfully",
        data
    })
}))

//get all Books

booksRoute.get("/books", asyncHandler(async (req: Request, res: Response) => {
    const { filter, sortBy = "createdAt", sort = "asc", limit = 10 } = req.query;

    // filter data by genre short data asc desc and set data limit to 10;

    const data = await Book.find(filter ? { genre: filter.toString().toUpperCase() } : {})
        .sort({ [sortBy.toString()]: sort === "asc" ? 1 : -1 })
        .limit(Number(limit));
    res.status(200).json({
        success: true,
        message: "Books retrieved successfully",
        data
    })
}))

// Get Single book

booksRoute.get("/books/:bookId", asyncHandler(async (req: Request, res: Response) => {
    const bookId = req.params.bookId;
    const data = await Book.findById(bookId);
    if (!data) {
        return res.status(404).json({
            success: false,
            message: "Book Not Found"
        })
    }
    res.status(200).json({
        success: true,
        message: "Book retrieved successfully",
        data
    })
}))

// Update A Book

booksRoute.put("/books/:bookId", asyncHandler(async (req: Request, res: Response) => {
    const bookId = req.params.bookId;
    const updatedBody = req.body
    const data = await Book.findByIdAndUpdate(bookId, updatedBody, { new: true });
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
    })
}))

// Delete A Book

booksRoute.delete("/books/:bookId", asyncHandler(async (req: Request, res: Response) => {
    const bookId = req.params.bookId;
    const data = await Book.findByIdAndDelete(bookId);
    res.status(data ? 200 : 404).json({
        success: !!data,
        message: data ? "Book Deleted successfully" : "Book Not Found",
        data: null
    })
}))

// Borrow A Book

booksRoute.post("/borrow", asyncHandler(async (req: Request, res: Response) => {
    const { book: bookId, quantity, dueDate } = req.body;
    const book = await Book.findOneAndUpdate(
        { _id: bookId, copies: { $gte: quantity } },
        { $inc: { copies: -quantity } },
        { new: true }
    )
    if (!book)
        return res.status(400).json({
            success: false,
            message: "Book not available or insufficient copies",
            data: null
        })

    await book.updateAvailability();

    const borrow = await Borrow.create({ book: bookId, quantity, dueDate })
    res.json({
        success: true,
        message: "Book borrowed successfully",
        data: borrow
    })
}))

// Borrowed book details

booksRoute.get("/borrow", asyncHandler(async (req: Request, res: Response) => {
    const data = await Borrow.aggregate([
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

    ])
    res.status(200).json({
        success: true,
        message: "Borrowed books summary retrieved successfully",
        data
    })
}))