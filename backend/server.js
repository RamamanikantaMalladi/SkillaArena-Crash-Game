const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const healthRoutes = require("./routes/health");
const walletRoutes = require("./routes/wallet");
const historyRoutes = require("./routes/history");
const crashRoutes = require("./routes/crash");
const betRoutes = require("./routes/bet");
const cashoutRoutes = require("./routes/cashout");
const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "SkillArena API root is working"
  });
});

app.use("/api/health", healthRoutes);
app.use("/api/wallet", walletRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/crash", crashRoutes);
app.use("/api/bet", betRoutes);
app.use("/api/cashout", cashoutRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SkillArena Backend running on port ${PORT}`);
});