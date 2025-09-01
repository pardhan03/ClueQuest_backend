const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const clueRoutes = require("./routes/clue");
const guessRoutes = require("./routes/guess");


const app = express();
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true, //
  })
);
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/clue", clueRoutes);
app.use("/guess", guessRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});