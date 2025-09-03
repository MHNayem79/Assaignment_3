"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const app_1 = __importDefault(require("./app"));
const port = 5000;
let server;
async function main() {
    try {
        await mongoose_1.default.connect('mongodb+srv://MHNayem:66221346@cluster0.beozs.mongodb.net/books-Collection?retryWrites=true&w=majority&appName=Cluster0');
        console.log("connected to mongodb using mongoose");
        server = app_1.default.listen(port, () => {
            console.log(`app is listening to port ${port}`);
        });
    }
    catch (error) {
        console.log(error);
    }
}
main();
//# sourceMappingURL=server.js.map