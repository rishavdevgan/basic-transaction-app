const Joi = require("joi");

const transactionValidator = Joi.object({
    description: Joi.string().trim().min(3).max(100).required(),
    debitAmount: Joi.number().min(0).required(),
    creditAmount: Joi.number().min(0).required(),
    transactionType: Joi.string().valid("CREDIT","DEBIT")
});

module.exports = { transactionValidator };