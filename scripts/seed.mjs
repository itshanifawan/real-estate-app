/**
 * Seeds your MongoDB Atlas database with the same dummy data that was in
 * src/data/mock.ts, so your dashboard has real records to work with
 * immediately after wiring the backend.
 *
 * Usage:
 *   npm run seed
 *
 * This reads MONGODB_URI from .env.local. It clears each collection
 * before inserting, so it's safe to re-run.
 *
 * Note: the data below is duplicated from src/data/mock.ts rather than
 * imported, because plain Node can't import a .ts file directly.
 */
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI. Make sure .env.local has it set.");
  process.exit(1);
}

const listings = [
  {
    id: "L-1042",
    title: "Hillside Court Residence",
    address: "Street 14, F-7",
    city: "Islamabad",
    price: 42500000,
    status: "active",
    type: "House",
    beds: 5,
    baths: 6,
    areaSqft: 4200,
    agent: "Ayesha Raza",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    listedOn: "2026-06-02",
    views: 1284,
  },
  {
    id: "L-1043",
    title: "Emaar Canyon Views Apartment",
    address: "DHA Phase 6",
    city: "Karachi",
    price: 18900000,
    status: "pending",
    type: "Apartment",
    beds: 3,
    baths: 3,
    areaSqft: 1850,
    agent: "Hamza Sheikh",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80",
    listedOn: "2026-07-11",
    views: 742,
  },
  {
    id: "L-1044",
    title: "Bahria Grand Villa",
    address: "Bahria Town Phase 8",
    city: "Rawalpindi",
    price: 65000000,
    status: "sold",
    type: "Villa",
    beds: 6,
    baths: 7,
    areaSqft: 6100,
    agent: "Ayesha Raza",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
    listedOn: "2026-05-20",
    views: 2310,
  },
  {
    id: "L-1045",
    title: "Gulberg Commercial Plaza",
    address: "MM Alam Road",
    city: "Lahore",
    price: 95000000,
    status: "active",
    type: "Commercial",
    beds: 0,
    baths: 4,
    areaSqft: 8800,
    agent: "Bilal Ahmed",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    listedOn: "2026-07-28",
    views: 511,
  },
  {
    id: "L-1046",
    title: "Model Town Corner Plot",
    address: "Block C, Model Town",
    city: "Lahore",
    price: 27000000,
    status: "draft",
    type: "Plot",
    beds: 0,
    baths: 0,
    areaSqft: 5000,
    agent: "Hamza Sheikh",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80",
    listedOn: "2026-08-01",
    views: 88,
  },
  {
    id: "L-1047",
    title: "Clifton Seaview Penthouse",
    address: "Block 5, Clifton",
    city: "Karachi",
    price: 78500000,
    status: "active",
    type: "Apartment",
    beds: 4,
    baths: 5,
    areaSqft: 3900,
    agent: "Bilal Ahmed",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    listedOn: "2026-06-19",
    views: 1560,
  },
];

const leads = [
  { id: "LD-201", name: "Usman Tariq", email: "usman.t@example.com", phone: "0300-1234567", interestedIn: "Hillside Court Residence", stage: "New", source: "Website", agent: "Ayesha Raza", updatedAt: "2026-08-12" },
  { id: "LD-202", name: "Sana Malik", email: "sana.malik@example.com", phone: "0321-9876543", interestedIn: "Emaar Canyon Views Apartment", stage: "Contacted", source: "Zameen", agent: "Hamza Sheikh", updatedAt: "2026-08-11" },
  { id: "LD-203", name: "Farhan Qureshi", email: "farhanq@example.com", phone: "0333-4455667", interestedIn: "Gulberg Commercial Plaza", stage: "Tour Scheduled", source: "Referral", agent: "Bilal Ahmed", updatedAt: "2026-08-10" },
  { id: "LD-204", name: "Mahnoor Khan", email: "mahnoor.k@example.com", phone: "0345-1122334", interestedIn: "Clifton Seaview Penthouse", stage: "Offer Made", source: "Facebook", agent: "Bilal Ahmed", updatedAt: "2026-08-09" },
  { id: "LD-205", name: "Ahsan Iqbal", email: "ahsan.iqbal@example.com", phone: "0312-7788990", interestedIn: "Model Town Corner Plot", stage: "Closed", source: "Walk-in", agent: "Hamza Sheikh", updatedAt: "2026-08-05" },
  { id: "LD-206", name: "Rimsha Aslam", email: "rimsha.a@example.com", phone: "0301-5566778", interestedIn: "Bahria Grand Villa", stage: "New", source: "Website", agent: "Ayesha Raza", updatedAt: "2026-08-12" },
];

const agents = [
  { id: "AG-01", name: "Ayesha Raza", email: "ayesha.raza@hanif.com", phone: "0300-1112233", listings: 14, dealsClosed: 22, rating: 4.9, avatar: "https://i.pravatar.cc/100?img=47" },
  { id: "AG-02", name: "Hamza Sheikh", email: "hamza.sheikh@hanif.com", phone: "0321-2223344", listings: 9, dealsClosed: 15, rating: 4.7, avatar: "https://i.pravatar.cc/100?img=12" },
  { id: "AG-03", name: "Bilal Ahmed", email: "bilal.ahmed@hanif.com", phone: "0333-3334455", listings: 11, dealsClosed: 19, rating: 4.8, avatar: "https://i.pravatar.cc/100?img=33" },
];

const transactions = [
  { id: "TX-501", property: "Bahria Grand Villa", buyer: "Imran Sheikh", seller: "Zara Nadeem", amount: 65000000, commission: 1300000, status: "Completed", date: "2026-08-01" },
  { id: "TX-502", property: "Model Town Corner Plot", buyer: "Ahsan Iqbal", seller: "Hanif Estates", amount: 27000000, commission: 540000, status: "In Escrow", date: "2026-08-08" },
  { id: "TX-503", property: "Emaar Canyon Views Apartment", buyer: "Sana Malik", seller: "Faisal Group", amount: 18900000, commission: 378000, status: "Pending Approval", date: "2026-08-11" },
];

const ListingSchema = new mongoose.Schema({}, { strict: false, timestamps: true });
const LeadSchema = new mongoose.Schema({}, { strict: false, timestamps: true });
const AgentSchema = new mongoose.Schema({}, { strict: false, timestamps: true });
const TransactionSchema = new mongoose.Schema({}, { strict: false, timestamps: true });

const Listing = mongoose.model("Listing", ListingSchema);
const Lead = mongoose.model("Lead", LeadSchema);
const Agent = mongoose.model("Agent", AgentSchema);
const Transaction = mongoose.model("Transaction", TransactionSchema);

async function seed() {
  console.log("Connecting to MongoDB Atlas...");
  await mongoose.connect(MONGODB_URI);

  console.log("Clearing existing collections...");
  await Promise.all([
    Listing.deleteMany({}),
    Lead.deleteMany({}),
    Agent.deleteMany({}),
    Transaction.deleteMany({}),
  ]);

  console.log("Inserting mock data...");
  await Listing.insertMany(listings);
  await Lead.insertMany(leads);
  await Agent.insertMany(agents);
  await Transaction.insertMany(transactions);

  console.log(
    `Done: ${listings.length} listings, ${leads.length} leads, ${agents.length} agents, ${transactions.length} transactions inserted.`
  );

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
