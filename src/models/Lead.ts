import { Schema, models, model } from "mongoose";

const LeadSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    interestedIn: { type: String, required: true },
    stage: {
      type: String,
      enum: ["New", "Contacted", "Tour Scheduled", "Offer Made", "Closed"],
      default: "New",
    },
    source: {
      type: String,
      enum: ["Website", "Referral", "Zameen", "Facebook", "Walk-in"],
      required: true,
    },
    agent: { type: String, required: true },
    updatedAt: { type: String, required: true },
  },
  { timestamps: true }
);

export default models.Lead || model("Lead", LeadSchema);
