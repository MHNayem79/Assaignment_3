import express, { Application, NextFunction, Request, Response } from "express"
import { booksRoute } from "./app/controllers/books.controller";
import { errorHandler } from "./app/middlewear/errorHandler";
const app: Application = express();
app.use(express.json())
app.use("/api", booksRoute)

app.get("/", (req: Request, res: Response) => {
    res.send("Welcome to Library Management Api")
})
app.use((req: Request, res: Response, next: NextFunction) => {
    res.status(404).json({ success: false, message: "Route not Found" })
})
app.use(errorHandler)

export default app;