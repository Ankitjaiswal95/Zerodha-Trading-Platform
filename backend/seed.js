require("dns").setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config();
const mongoose = require("mongoose");
const { HoldingsModel } = require("./model/HoldingsModel");

const fallbackHoldings = [
  {
    name: "BHARTIARTL",
    qty: 2,
    avg: 538.05,
    price: 541.15,
    net: "+0.58%",
    day: "+2.99%",
  },
  {
    name: "HDFCBANK",
    qty: 2,
    avg: 1383.4,
    price: 1522.35,
    net: "+10.04%",
    day: "+0.11%",
  },
  {
    name: "HINDUNILVR",
    qty: 1,
    avg: 2335.85,
    price: 2417.4,
    net: "+3.49%",
    day: "+0.21%",
  },
  {
    name: "INFY",
    qty: 1,
    avg: 1350.5,
    price: 1555.45,
    net: "+15.18%",
    day: "-1.60%",
    isLoss: true,
  },
  {
    name: "ITC",
    qty: 5,
    avg: 202.0,
    price: 207.9,
    net: "+2.92%",
    day: "+0.80%",
  },
  {
    name: "RELIANCE",
    qty: 3,
    avg: 2810.0,
    price: 2875.2,
    net: "+2.33%",
    day: "-0.10%",
  },
  {
    name: "TCS",
    qty: 1,
    avg: 3150.0,
    price: 3194.8,
    net: "+1.43%",
    day: "+0.55%",
  },
  {
    name: "SBIN",
    qty: 4,
    avg: 410.0,
    price: 430.2,
    net: "+4.88%",
    day: "+0.75%",
  },
  {
    name: "AXISBANK",
    qty: 5,
    avg: 850.0,
    price: 840.1,
    net: "-1.16%",
    day: "-0.40%",
    isLoss: true,
  },
  {
    name: "TATAMOTORS",
    qty: 6,
    avg: 965.25,
    price: 982.4,
    net: "+1.78%",
    day: "+0.63%",
  },
  {
    name: "MARUTI",
    qty: 1,
    avg: 12250.0,
    price: 11980.5,
    net: "-2.20%",
    day: "-0.35%",
    isLoss: true,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB for seeding.");

    // Clear existing holdings
    await HoldingsModel.deleteMany({});
    console.log("Cleared existing holdings.");

    // Insert fallback holdings
    await HoldingsModel.insertMany(fallbackHoldings);
    console.log("Successfully seeded default holdings!");

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
}

seed();
