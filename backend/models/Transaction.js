const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
    description: { type: String, required: true },
    debitAmount: { type: Number, required: true },
    creditAmount: { type: Number, required: true },
    transactionType: { type: String, required: true },
    runningBalance: { type: Number, required: false },
    createdAt: { type: Number, required: true },
    updatedAt: { type: Number, required: true }
});

module.exports = mongoose.model("Transaction", transactionSchema);