"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Book = void 0;
const mongoose_1 = require("mongoose");
const bookSchema = new mongoose_1.Schema({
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
});
bookSchema.methods.updateAvailability = async function () {
    this.available = this.copies > 0;
    await this.save();
};
// pre save middlewear
bookSchema.pre("save", function (next) {
    this.available = this.copies > 0;
    next();
});
bookSchema.post("save", function (doc) {
    console.log(`Book "${doc.title}" saved.copies:${doc.copies},Available:${doc.available} `);
});
exports.Book = (0, mongoose_1.model)("Book", bookSchema);
//# sourceMappingURL=books.model.js.map