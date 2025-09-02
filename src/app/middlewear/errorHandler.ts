import { NextFunction, Request, Response } from "express";

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error("Error:", err)
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid Id Format",

        })
    }
    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: err.message
        })
    }
    res.status(500).json({
        success: false,
        message: err.message || "something went wrong on the server"
    })
}