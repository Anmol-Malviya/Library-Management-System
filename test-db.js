const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

async function run() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect("mongodb://anmoldiscord4328:Anmol4328@ac-0hphldi-shard-00-00.bhaiorc.mongodb.net:27017,ac-0hphldi-shard-00-01.bhaiorc.mongodb.net:27017,ac-0hphldi-shard-00-02.bhaiorc.mongodb.net:27017/libraryManagement?ssl=true&replicaSet=atlas-9ap4q8-shard-0&authSource=admin&retryWrites=true&w=majority");
    console.log("Connected successfully!");

    const adminSchema = new mongoose.Schema({
      username: { type: String, required: true, unique: true },
      passwordHash: { type: String, required: true },
    }, { timestamps: true });

    const Admin = mongoose.models.Admin || mongoose.model("Admin", adminSchema);

    // Create the default admin
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      const defaultHash = await bcrypt.hash("admin", 10);
      await Admin.create({ username: "admin", passwordHash: defaultHash });
      console.log("Admin user 'admin' created successfully.");
    } else {
      console.log("Admin user already exists.");
    }
    
    console.log("Database 'libraryManagement' is now created and initialized!");
    process.exit(0);
  } catch (err) {
    console.error("Connection failed:", err);
    process.exit(1);
  }
}

run();
