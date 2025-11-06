const app = require("./src/app");
require("dotenv").config();
const port = process.env.PORT || 3002;

app.listen(port, () => {
  console.log("Server listing on port: ", port);
});
