"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const books_controller_1 = require("./app/controllers/books.controller");
const errorHandler_1 = require("./app/middlewear/errorHandler");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/api", books_controller_1.booksRoute);
app.get("/", (req, res) => {
    res.send("Welcome to The Mehedi's World");
});
app.use((req, res, next) => {
    res.status(404).json({ success: false, message: "Route not Found" });
});
app.use(errorHandler_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map