const express = require("express");
const router = express.Router();
router.post("/", (req, res) => {
  const { name } = req.body;
  if (!name) res.status(401).send("Please Provide Credintials");
  res.status(201).send(`Hello ${name}`);
});

module.exports = router;
