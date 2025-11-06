const express = require("express");
const router = express.Router();
const {
  getPersonalLoanDescription,
} = require("../controllers/personalLoan.controller");

router.post("/", getPersonalLoanDescription);

module.exports = router;
