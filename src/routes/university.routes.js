const express = require("express");
const router = express.Router();
const {
  getUniversityDescription,
} = require("../controllers/universityDesc.controller");

router.post("/", getUniversityDescription);

module.exports = router;
