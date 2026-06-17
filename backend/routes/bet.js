const express = require("express");
const router = express.Router();

const wallet = require("../data/wallet");

router.post("/", (req, res) => {
  const { amount } = req.body;

  if (amount > wallet.balance) {
    return res.status(400).json({
      success: false,
      message: "Insufficient balance"
    });
  }

  wallet.balance -= amount;

  res.json({
    success: true,
    amount,
    balance: wallet.balance,
    message: "Bet placed successfully"
  });
});

module.exports = router;