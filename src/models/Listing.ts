import mongoose, { Schema, models, model } from "mongoose";

const ListingSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    price: { type: Number, required: true },
    status: {
      type: String,
      enum: ["active", "pending", "sold", "draft"],
      default: "draft",
    },
    type: {
      type: String,
      enum: ["House", "Apartment", "Villa", "Plot", "Commercial"],
      required: true,
    },
    beds: { type: Number, default: 0 },
    baths: { type: Number, default: 0 },
    areaSqft: { type: Number, required: true },
    agent: { type: String, required: true },
    image: { type: String, default: "" },
    listedOn: { type: String, required: true },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default models.Listing || model("Listing", ListingSchema);
