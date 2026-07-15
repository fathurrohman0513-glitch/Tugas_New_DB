const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const podsRouter = require("./routes/pods");

const app = express();

app.use(helmet()); // Set security headers (X-Frame-Options, CSP, dll)
app.use(
  cors({
    origin: process.env.ALLOWED_ORIGINS?.split(",") || "http://localhost:3000",
    credentials: true,
  }),
);

app.use(express.json({ limit: "10kb" })); // Parse JSON body, batasi ukuran
app.use(express.urlencoded({ extended: false })); // Parse form data

if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

app.use("/pods", podsRouter);

app.get("/api/v1/pods", (req, res) => {
  res.json({
    jenis: "Panda",
    harga: 240000,
    stock: 24,
  });
});

app.use((req, res) => {
  res
    .status(404)
    .json({ error: `Route ${req.method} ${req.path} tidak ditemukan` });
});

app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Terjadi kesalahan di server";

  // Jangan expose stack trace ke client di production
  if (process.env.NODE_ENV !== "production") {
    console.error(err.stack);
  }

  res.status(status).json({ error: message });
});

module.exports = app;
