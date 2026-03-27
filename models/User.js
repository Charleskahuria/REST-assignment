const mongoose = require("mongoose");

// This schema defines the structure of the user document in MongoDB.
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    age: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// This exports the User model so it can be used in server.js.
module.exports = mongoose.model("User", userSchema);
