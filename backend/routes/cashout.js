const express = require("express");
const router = express.Router();

const wallet = require("../data/wallet");

router.post("/", (req, res) => {
  const { betAmount, multiplier } = req.body;

  const winnings = Number(
    (betAmount * multiplier).toFixed(2)
  );

  wallet.balance += winnings;

  res.json({
    success: true,
    winnings,
    balance: wallet.balance,
    message: `You won ${winnings} coins!`
  });
});

module.exports = router;