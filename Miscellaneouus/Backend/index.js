const express = require("express");
const app = express();
const port = 8080;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/register", (req, res) => {
  let { user, password } = req.query;
  res.send(`Standart GET Response. Welcome ${user}!`);
});

app.post("/register", (req, res) => {
  let { user, password } = req.body;
  res.send(`Standart POST Response. Welcome${user}! `);
});

app.listen(port, () => {
  console.log(`listening to port http://localhost:${port}`);
});
