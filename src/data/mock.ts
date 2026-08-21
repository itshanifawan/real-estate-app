export type ListingStatus = "active" | "pending" | "sold" | "draft";

export interface Listing {
  id: string;
  title: string;
  address: string;
  city: string;
  price: number;
  status: ListingStatus;
  type: "House" | "Apartment" | "Villa" | "Plot" | "Commercial";
  beds: number;
  baths: number;
  areaSqft: number;
  agent: string;
  image: string;
  listedOn: string;
  views: number;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  interestedIn: string;
  stage: "New" | "Contacted" | "Tour Scheduled" | "Offer Made" | "Closed";
  source: "Website" | "Referral" | "Zameen" | "Facebook" | "Walk-in";
  agent: string;
  updatedAt: string;
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  listings: number;
  dealsClosed: number;
  rating: number;
  avatar: string;
}

export interface Transaction {
  id: string;
  property: string;
  buyer: string;
  seller: string;
  amount: number;
  commission: number;
  status: "Completed" | "In Escrow" | "Pending Approval";
  date: string;
}

export const listings: Listing[] = [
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

export const leads: Lead[] = [
  { id: "LD-201", name: "Usman Tariq", email: "usman.t@example.com", phone: "0300-1234567", interestedIn: "Hillside Court Residence", stage: "New", source: "Website", agent: "Ayesha Raza", updatedAt: "2026-08-12" },
  { id: "LD-202", name: "Sana Malik", email: "sana.malik@example.com", phone: "0321-9876543", interestedIn: "Emaar Canyon Views Apartment", stage: "Contacted", source: "Zameen", agent: "Hamza Sheikh", updatedAt: "2026-08-11" },
  { id: "LD-203", name: "Farhan Qureshi", email: "farhanq@example.com", phone: "0333-4455667", interestedIn: "Gulberg Commercial Plaza", stage: "Tour Scheduled", source: "Referral", agent: "Bilal Ahmed", updatedAt: "2026-08-10" },
  { id: "LD-204", name: "Mahnoor Khan", email: "mahnoor.k@example.com", phone: "0345-1122334", interestedIn: "Clifton Seaview Penthouse", stage: "Offer Made", source: "Facebook", agent: "Bilal Ahmed", updatedAt: "2026-08-09" },
  { id: "LD-205", name: "Ahsan Iqbal", email: "ahsan.iqbal@example.com", phone: "0312-7788990", interestedIn: "Model Town Corner Plot", stage: "Closed", source: "Walk-in", agent: "Hamza Sheikh", updatedAt: "2026-08-05" },
  { id: "LD-206", name: "Rimsha Aslam", email: "rimsha.a@example.com", phone: "0301-5566778", interestedIn: "Bahria Grand Villa", stage: "New", source: "Website", agent: "Ayesha Raza", updatedAt: "2026-08-12" },
];

export const agents: Agent[] = [
  { id: "AG-01", name: "Ayesha Raza", email: "ayesha.raza@hanif.com", phone: "0300-1112233", listings: 14, dealsClosed: 22, rating: 4.9, avatar: "https://i.pravatar.cc/100?img=47" },
  { id: "AG-02", name: "Hamza Sheikh", email: "hamza.sheikh@hanif.com", phone: "0321-2223344", listings: 9, dealsClosed: 15, rating: 4.7, avatar: "https://i.pravatar.cc/100?img=12" },
  { id: "AG-03", name: "Bilal Ahmed", email: "bilal.ahmed@hanif.com", phone: "0333-3334455", listings: 11, dealsClosed: 19, rating: 4.8, avatar: "https://i.pravatar.cc/100?img=33" },
];

export const transactions: Transaction[] = [
  { id: "TX-501", property: "Bahria Grand Villa", buyer: "Imran Sheikh", seller: "Zara Nadeem", amount: 65000000, commission: 1300000, status: "Completed", date: "2026-08-01" },
  { id: "TX-502", property: "Model Town Corner Plot", buyer: "Ahsan Iqbal", seller: "Hanif Estates", amount: 27000000, commission: 540000, status: "In Escrow", date: "2026-08-08" },
  { id: "TX-503", property: "Emaar Canyon Views Apartment", buyer: "Sana Malik", seller: "Faisal Group", amount: 18900000, commission: 378000, status: "Pending Approval", date: "2026-08-11" },
];

export const revenueByMonth = [
  { month: "Feb", revenue: 4.2, deals: 6 },
  { month: "Mar", revenue: 5.1, deals: 8 },
  { month: "Apr", revenue: 3.8, deals: 5 },
  { month: "May", revenue: 6.4, deals: 9 },
  { month: "Jun", revenue: 7.9, deals: 11 },
  { month: "Jul", revenue: 6.1, deals: 8 },
  { month: "Aug", revenue: 8.6, deals: 12 },
];

export const listingsByType = [
  { type: "House", count: 18 },
  { type: "Apartment", count: 24 },
  { type: "Villa", count: 9 },
  { type: "Plot", count: 12 },
  { type: "Commercial", count: 6 },
];

export function formatPKR(amount: number): string {
  if (amount >= 10000000) return `PKR ${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `PKR ${(amount / 100000).toFixed(1)} Lac`;
  return `PKR ${amount.toLocaleString()}`;
}
