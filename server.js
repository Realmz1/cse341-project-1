const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");
const { ObjectId } = require("mongodb");
const mongodb = require("./data/database");

dotenv.config();
const app = express();
const port = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Wait until DB is ready before starting server
mongodb.initDb((err, db) => {
  if (err) {
    console.error("❌ DB connection error:", err);
    process.exit(1);
  } else {
    console.log("✅ Connected to MongoDB");

    // Routes
    const contactsController = require("./controllers/contact");
app.get("/", contactsController.getAll);


    app.get("/contacts", async (req, res) => {
      try {
        const result = await db.collection("contacts").find({}).toArray();
        res.json(result);
      } catch (e) {
        res.status(500).json({ error: "Failed to fetch contacts" });
      }
    });

    app.get("/contacts/:id", async (req, res) => {
      try {
        const result = await db.collection("contacts").findOne({ _id: new ObjectId(req.params.id) });
        if (!result) return res.status(404).json({ error: "Not found" });
        res.json(result);
      } catch {
        res.status(400).json({ error: "Invalid ID" });
      }
    });

    app.listen(port, () => {
      console.log(`🚀 Server running on port ${port}`);
    });
  }
});
