import { model, Schema } from "mongoose";
import { IBook } from "../interfaces/books.interface";
import { Model } from "mongoose";

interface IBookMethods {
    updateAvailability: () => Promise<void>;
}
type BookModel = Model<IBook, {}, IBookMethods>;

const bookSchema = new Schema<IBook, BookModel>({
    title: { type: String, required: true },
    author: { type: String, required: true },
    genre: {
        type: String,
        required: true,
        uppercase: true,
        enum: ["FICTION", "NON_FICTION", "SCIENCE", "HISTORY", "BIOGRAPHY", "FANTASY"],
        message: "Genre must be one of FICTION, NON_FICTION, SCIENCE, HISTORY, BIOGRAPHY, FANTASY",
    },
    isbn: { type: String, required: true, unique: true },
    description: { type: String, default: "" },
    copies: {
        type: Number,
        required: true,
        min: [0, "Copies can not be nagetive"],
        validate: {
            validator: Number.isInteger,
            message: 'Copies must be an Integer'
        },
    },
    available: { type: Boolean, default: true }
}, {
    versionKey: false,
    timestamps: true
}
)
bookSchema.methods.updateAvailability = async function () {
    this.available = this.copies > 0;
    await this.save()
}
// pre save middlewear

bookSchema.pre("save", function (next) {
    this.available = this.copies > 0;
    next();
})

bookSchema.post("save", function (doc) {
    console.log(`Book "${doc.title}" saved.copies:${doc.copies},Available:${doc.available} `);
});

export const Book = model<IBook, BookModel>("Book", bookSchema)