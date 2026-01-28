const express = require("express");
const app = express();

let port = 8080;

app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});

app.use((req, res) => {
  console.log("new incomming request");
  // res.send("This is basic response");
  let code = "<h1>Fruits</h1><ul><li>Orange</li><li>Mango</li></ul>";
  res.send(code);
});
