import { Schema, models, model } from "mongoose";

const AgentSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    listings: { type: Number, default: 0 },
    dealsClosed: { type: Number, default: 0 },
    rating: { type: Number, default: 5 },
    avatar: { type: String, default: "" },
  },
  { timestamps: true }
);

export default models.Agent || model("Agent", AgentSchema);
