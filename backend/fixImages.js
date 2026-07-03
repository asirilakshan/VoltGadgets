/**
 * fixImages.js — Run this ONCE to patch broken product image URLs in the database.
 * Usage: node backend/fixImages.js
 */

require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const fixes = [
  {
    name: "ProGrip Wireless Controller",
    imageUrl: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=800&q=80",
  },
  {
    name: "UltraBook 14",
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
  },
  {
    name: "Braided USB-C Fast Cable (2m)",
    imageUrl: "https://assets.gadgetandgear.com/upload/media/belkin-braided-240w-usb-c-to-usc-c-cable-1180.jpeg",
  },
];

const run = async () => {
  await connectDB();

  for (const fix of fixes) {
    const result = await Product.updateOne(
      { name: fix.name },
      { $set: { imageUrl: fix.imageUrl } }
    );
    if (result.matchedCount === 0) {
      console.log(`⚠️  Not found: "${fix.name}"`);
    } else {
      console.log(`✅  Fixed: "${fix.name}"`);
    }
  }

  console.log("\nDone! All image URLs updated.");
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
