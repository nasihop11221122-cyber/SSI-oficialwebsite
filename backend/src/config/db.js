import mongoose from "mongoose";
import dns from "dns";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const connectDB = async () => {
  try {
    console.log("Loaded URI:", process.env.MONGO_ONLINE_URL); // debug line

    const conn = await mongoose.connect(
      process.env.MONGO_ONLINE_URL ||
      "mongodb://localhost:27017/SSI"
    );

    console.log(`MongoDB Connected : ${conn.connection.host}`);
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

export default connectDB;