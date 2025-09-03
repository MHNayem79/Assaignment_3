import mongoose from "mongoose";
export declare const Borrow: mongoose.Model<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    book: mongoose.Types.ObjectId;
    quantity: number;
    dueDate: NativeDate;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    book: mongoose.Types.ObjectId;
    quantity: number;
    dueDate: NativeDate;
}, {}, {
    timestamps: true;
    versionKey: false;
}> & {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    book: mongoose.Types.ObjectId;
    quantity: number;
    dueDate: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
    versionKey: false;
}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    book: mongoose.Types.ObjectId;
    quantity: number;
    dueDate: NativeDate;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    book: mongoose.Types.ObjectId;
    quantity: number;
    dueDate: NativeDate;
}>, {}, mongoose.ResolveSchemaOptions<{
    timestamps: true;
    versionKey: false;
}>> & mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    book: mongoose.Types.ObjectId;
    quantity: number;
    dueDate: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
}>>;
//# sourceMappingURL=borrow.model.d.ts.map