console.log("🔥 APP.JS STARTED 🔥");
require("dotenv").config();
console.log("DB URL:", process.env.DATABASE_URL);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());

// ✅ REQUIRED BODY PARSER (MOST IMPORTANT)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ ROUTE
app.use("/category", require("./router/category.route"));

mongoose
  .connect(process.env.DATABASE_URL)
  .then(() => {
    console.log("✅ MongoDB connected successfully");

    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server running on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ MongoDB connection failed");
    console.error(error.message);
  });
