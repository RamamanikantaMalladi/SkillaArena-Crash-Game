const express = require("express");
const router = express.Router();

const history = require("../data/history");

router.get("/", (req, res) => {
  res.json(history);
});

module.exports = router;