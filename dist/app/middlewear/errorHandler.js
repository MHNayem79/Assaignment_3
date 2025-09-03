"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errorHandler = (err, req, res, next) => {
    console.error("Error:", err);
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid Id Format",
        });
    }
    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }
    res.status(500).json({
        success: false,
        message: err.message || "something went wrong on the server"
    });
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandler.js.map