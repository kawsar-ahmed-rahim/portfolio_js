//ENV
const dotENV = require("dotenv");
dotENV.config();

// express js
const express = require("express");
const router = require("./src/routes/api");
const app = new express();

//security middleware
const ratelimit = require("express-rate-limit");
const helmet = require("helmet");
const mongoSanitize = require("express-mongo-sanitize");
const hpp = require("hpp");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// Database MongoDB
const mongoose = require("mongoose");

//security middleware implements
app.use(cookieParser());
app.use(helmet());
app.use(mongoSanitize());
// app.use(xss());
app.use(hpp());
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb" }));

// Database connect

let url = `mongodb://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_SHARDS}/${process.env.DB_NAME}?ssl=true&replicaSet=${process.env.REPLICA_SET}&authSource=admin`;

let option = {
  autoIndex: true,
  serverSelectionTimeoutMS: 30000,
  socketTimeoutMS: 45000,
  connectTimeoutMS: 10000,
  maxPoolSize: 10,
  minPoolSize: 2,
};

mongoose
  .connect(url, option)
  .then((res) => {
    console.log("database connected.");
  })
  .catch((err) => {
    console.log(err);
  });

// Request rate limit
let limiter = ratelimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
});
app.use(limiter);

//default API router
app.use("/api/v1", router);

app.use(express.static("client"));
app.use("/api/v1/get-file", express.static("uploads"));

// Undefined Router
app.use("*", (req, res) => {
  res.status(404).json({ status: "404", data: "Not found" });
});
console.log("📍 Applying /api/v1 routes");

module.exports = app;
  