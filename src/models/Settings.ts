import { Schema, models, model } from "mongoose";

/**
 * Settings is a singleton collection — there is only ever one document.
 * The API always reads/writes the first (and only) document it finds,
 * creating it with defaults on first access if none exists yet.
 */
const SettingsSchema = new Schema(
  {
    agencyName: { type: String, default: "Hanif Estates" },
    supportEmail: { type: String, default: "" },
    contactNumber: { type: String, default: "" },
    commissionRate: { type: String, default: "2.0" },
    officeAddress: { type: String, default: "" },
    currency: { type: String, default: "PKR" },
    timezone: { type: String, default: "Asia/Karachi" },
    defaultListingStatus: { type: String, default: "draft" },
    defaultListingType: { type: String, default: "House" },
    notifications: {
      newLead: { type: Boolean, default: true },
      listingStatus: { type: Boolean, default: true },
      offerReceived: { type: Boolean, default: true },
      dealClosed: { type: Boolean, default: true },
      weeklyReport: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
);

export default models.Settings || model("Settings", SettingsSchema);