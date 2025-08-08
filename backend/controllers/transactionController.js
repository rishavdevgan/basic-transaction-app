const Transaction = require("../models/Transaction");
const { transactionValidator } = require("../validators/transactionValidation");

exports.addTransaction = async (req, res) => {
    const { error } = transactionValidator.validate(req.body || {});
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    try {
        const { description, debitAmount, creditAmount, transactionType } = req.body;

        const dataToSave = {
            description,
            debitAmount,
            creditAmount,
            transactionType,
            createdAt: new Date(),
            updatedAt: new Date(),
            runningBalance: 0
        };
        // console.log(dataToSave);

        const findLastTransaction = await Transaction.findOne().sort({ createdAt: -1 }).limit(1);
        if (findLastTransaction) {
            if (transactionType == "CREDIT") {
                dataToSave.runningBalance = findLastTransaction.runningBalance + Number(creditAmount);
            } else {
                dataToSave.runningBalance = findLastTransaction.runningBalance - Number(debitAmount);
            }
        } else {
            dataToSave.runningBalance = dataToSave.creditAmount;
        }
        const saveData = await Transaction.insertOne(dataToSave);
        console.log(saveData);

        if (saveData) {
            res.status(200).json({ message: "Transaction done successfully" });
        } else {
            res.status(400).json({ message: "Error saving data. Please try again" });
        }
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}

exports.getTransactions = async (req, res) => {
    try {
        const data = await Transaction.find().sort({ createdAt: -1 });
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}