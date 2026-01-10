import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const productSchema = new mongoose.Schema({
  title: String,
  price: Number,
  status: { type: Boolean, default: true },
  category: String
});

productSchema.plugin(mongoosePaginate);

export const ProductModel = mongoose.model("Product", productSchema);