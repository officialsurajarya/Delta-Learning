const express = require("express");
const app = express();

// Middleware -> response send

app.get("/", (req, res) => {
    res.send();
})

app.listen(8080, () => {
    console.log("Server listening to port 8080");
})