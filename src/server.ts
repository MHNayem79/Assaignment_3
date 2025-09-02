import mongoose from "mongoose";
import app from "./app";
import { Server } from "http";

const port = 5000;
let server: Server;

async function main() {
    try {
        await mongoose.connect('mongodb+srv://MHNayem:66221346@cluster0.beozs.mongodb.net/books-Collection?retryWrites=true&w=majority&appName=Cluster0');
        console.log("connected to mongodb using mongoose")
        server = app.listen(port, () => {
            console.log(`app is listening to port ${port}`)
        })
    } catch (error) {
        console.log(error)
    }
}
main();