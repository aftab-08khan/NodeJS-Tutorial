const http = require("http");
const fs = require("fs");
const express = require("express");
const app = express();
app.get("/", (req, res) => {
  return res.send("Hello Home Page");
});
app.get("/about", (req, res) => {
  return res.send("Hello About Page " + req.query.name + " Welcome");
});
app.listen(8000, () => console.log("Server Started Broo!!!!"));
