const mongoose = require("mongoose");
const initData = require("./data.js"); // seeding data
const Listing = require("../models/listing.js"); // Listing model

const mongo_url_database = "mongodb://127.0.0.1:27017/wonderlust";

// Connect to DB
main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(mongo_url_database);
}

// Seeder function
const initDB = async () => {
    await Listing.deleteMany({}); // Clear existing data
    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: "68b354452ec64eb503a75b53",
    }));
    await Listing.insertMany(initData.data); // Insert fresh data
    console.log("data was initialized");
};

initDB(); // Run seeder
