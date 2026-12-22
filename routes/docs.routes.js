const express = require("express");
const router = express.Router();
const path = require('path');

/* Returns the homepage of the API documentation */
router.get("/", async(_req, res) => {
  res.sendFile(path.join(__dirname, '../docs/index.html'));
});

/* Return other assets for homepage */
router.get("/:asset", async(req, res) => {
  res.sendFile(req.params.asset, { root: path.join(__dirname, "../docs") });
});

module.exports = router