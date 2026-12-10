const mongoose = require("mongoose");
const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  type: {
    type: String,
    enum: ["income", "expense"],
    required: true
  },

  title: {
    type: String,
    required: true,
    trim: true
  },

  amount: {
    type: Number,
    required: true
  },

  category: {
    type: String,
    required: true,
    trim: true
  },

  date: {
    type: Date,
    required: true,
    default: Date.now
  },

  description: {
    type: String,
    default: ""
  }
});

module.exports = mongoose.model("Transaction", transactionSchema);
