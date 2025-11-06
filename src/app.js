const express = require("express");
const app = express();
const universityDescRouter = require("./routes/university.routes");

// Parse incoming JSON requests
app.use(express.json());

// Parse URL-encoded form data (like from HTML forms)
app.use(express.urlencoded({ extended: true }));

app.use("/v0/getDescription", universityDescRouter);
app.use("/v0/PLDescription", universityDescRouter);

module.exports = app;
