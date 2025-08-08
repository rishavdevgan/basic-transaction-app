const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();
const connectDB = require("./config/db");
const transactionRoutes = require("./routes/transactionRoute");

connectDB();

app.use(cors());
app.use(express.json());
app.use("/api", transactionRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));