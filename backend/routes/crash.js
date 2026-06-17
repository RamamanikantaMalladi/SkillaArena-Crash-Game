const express = require("express");
const router = express.Router();

const history = require("../data/history");

let multiplier = 1.0;
let crashed = false;

function startRound() {
  multiplier = 1.0;
  crashed = false;

  const crashPoint =
    Number((Math.random() * 4 + 1).toFixed(2));

  const interval = setInterval(() => {
    multiplier += 0.1;

    if (multiplier >= crashPoint) {
      clearInterval(interval);

      crashed = true;

      history.unshift({
        id: Date.now(),
        multiplier: crashPoint
      });

      if (history.length > 10) {
        history.pop();
      }

      setTimeout(() => {
        startRound();
      }, 3000);
    }
  }, 1000);
}

startRound();

router.get("/", (req, res) => {
  res.json({
    multiplier: Number(multiplier.toFixed(2)),
    crashed
  });
});

module.exports = router;