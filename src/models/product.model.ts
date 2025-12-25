import { Schema, model } from "mongoose";
import { IProduct } from "../types/product.types";

const productSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    quantity: Number,
    category: String
  },
  { timestamps: true }
);

export const Product = model<IProduct>("Product", productSchema);
