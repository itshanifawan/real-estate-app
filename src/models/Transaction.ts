import { Schema, models, model } from "mongoose";

const TransactionSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    property: { type: String, required: true },
    buyer: { type: String, required: true },
    seller: { type: String, required: true },
    amount: { type: Number, required: true },
    commission: { type: Number, required: true },
    status: {
      type: String,
      enum: ["Completed", "In Escrow", "Pending Approval"],
      default: "Pending Approval",
    },
    date: { type: String, required: true },
  },
  { timestamps: true }
);

export default models.Transaction || model("Transaction", TransactionSchema);
