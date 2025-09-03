import { IBook } from "../interfaces/books.interface";
import { Model } from "mongoose";
interface IBookMethods {
    updateAvailability: () => Promise<void>;
}
type BookModel = Model<IBook, {}, IBookMethods>;
export declare const Book: BookModel;
export {};
//# sourceMappingURL=books.model.d.ts.map