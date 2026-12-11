require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 8000;
const mongoose = require("mongoose");
const cors = require("cors");

app.use(express.json());

const MONGO_URL = process.env.MONGO_URL;
const formRoute = require("./Routes/FormRoute");
const formTwoRoute = require("./Routes/FormTwoRoute");
const SMSSender = require("./Routes/SMSRoute");
const FormModel = require("./Model/FormModel");   // ✅ सही import

// Scoped routes for token 101010 (Trading Billing System)
const authRoutes_101010 = require("./101010/routes/authRoutes");
const customerRoutes_101010 = require("./101010/routes/customerRoutes");
const tradeRoutes_101010 = require("./101010/routes/tradeRoutes");

// Scoped routes for token 008765
const authRoutes_008765 = require("./008765/routes/authRoutes");
const customerRoutes_008765 = require("./008765/routes/customerRoutes");
const tradeRoutes_008765 = require("./008765/routes/tradeRoutes");

// Scoped routes for token 005432
const authRoutes_005432 = require("./005432/routes/authRoutes");
const customerRoutes_005432 = require("./005432/routes/customerRoutes");
const tradeRoutes_005432 = require("./005432/routes/tradeRoutes");

// Scoped routes for token 567890
const authRoutes_567890 = require("./567890/routes/authRoutes");
const customerRoutes_567890 = require("./567890/routes/customerRoutes");
const tradeRoutes_567890 = require("./567890/routes/tradeRoutes");

// Scoped routes for token 202020 (Shree Laxmi Trader)
const authRoutes_202020 = require("./202020/routes/authRoutes");
const customerRoutes_202020 = require("./202020/routes/customerRoutes");
const tradeRoutes_202020 = require("./202020/routes/tradeRoutes");

// Scoped routes for token 606060 (Dhanlaxmi Brokerage Pvt. Ltd.)
const authRoutes_606060 = require("./606060/routes/authRoutes");
const customerRoutes_606060 = require("./606060/routes/customerRoutes");
const tradeRoutes_606060 = require("./606060/routes/tradeRoutes");

// Scoped routes for token 707070 (Copy of 606060)
const authRoutes_707070 = require("./707070/routes/authRoutes");
const customerRoutes_707070 = require("./707070/routes/customerRoutes");
const tradeRoutes_707070 = require("./707070/routes/tradeRoutes");

const allowedOrigins = [
  "https://supportcare.onrender.com",
  "https://new-shop-g5i2.onrender.com",
  "http://localhost:3000",
  "http://localhost:4000",
  "http://localhost:5173"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin) || origin.endsWith('.onrender.com')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

// Routes
app.use('/api/forms', formRoute);
app.use('/api/formTwo', formTwoRoute);
app.use('/api/sms', SMSSender);

// Scoped routes for token 101010 (Trading Billing System)
app.use('/api/101010/auth', authRoutes_101010);
app.use('/api/101010/customers', customerRoutes_101010);
app.use('/api/101010/trades', tradeRoutes_101010);

// Scoped routes for token 008765
app.use('/api/008765/auth', authRoutes_008765);
app.use('/api/008765/customers', customerRoutes_008765);
app.use('/api/008765/trades', tradeRoutes_008765);

// Scoped routes for token 005432
app.use('/api/005432/auth', authRoutes_005432);
app.use('/api/005432/customers', customerRoutes_005432);
app.use('/api/005432/trades', tradeRoutes_005432);

// Scoped routes for token 567890
app.use('/api/567890/auth', authRoutes_567890);
app.use('/api/567890/customers', customerRoutes_567890);
app.use('/api/567890/trades', tradeRoutes_567890);

// Scoped routes for token 202020 (Shree Laxmi Trader)
app.use('/api/202020/auth', authRoutes_202020);
app.use('/api/202020/customers', customerRoutes_202020);
app.use('/api/202020/trades', tradeRoutes_202020);

// Scoped routes for token 606060 (Dhanlaxmi Brokerage Pvt. Ltd.)
app.use('/api/606060/auth', authRoutes_606060);
app.use('/api/606060/customers', customerRoutes_606060);
app.use('/api/606060/trades', tradeRoutes_606060);

// Scoped routes for token 707070 (Copy of 606060)
app.use('/api/707070/auth', authRoutes_707070);
app.use('/api/707070/customers', customerRoutes_707070);
app.use('/api/707070/trades', tradeRoutes_707070);


// DB connect + default update
mongoose.connect(MONGO_URL)
  .then(async () => {
    console.log("mongoDB is Connect");

    // सिर्फ़ उन records में organization set करो जिनमें field नहीं है
    // await FormModel.updateMany(
    //   { orgnization: { $exists: false } },
    //   { $set: { orgnization: "VIPUL ORGANIZATION" } }
    // );

    // console.log("Default organization updated ✅");

    app.listen(PORT, () => {
      console.log(`Server is Listen on ${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });




