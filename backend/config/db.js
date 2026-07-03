const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    console.error(
      "\nTroubleshooting tips:\n" +
      "1. If using local MongoDB, make sure the MongoDB service is running.\n" +
      "   (Windows: 'Get-Service -Name MongoDB' then 'Start-Service -Name MongoDB',\n" +
      "    or run 'mongod' in a separate terminal)\n" +
      "2. If using MongoDB Atlas, double-check your MONGO_URI in the .env file,\n" +
      "   including username, password, and that your IP is allow-listed.\n"
    );
    process.exit(1);
  }
};

module.exports = connectDB;
