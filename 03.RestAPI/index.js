const express = require("express");
const app = express();
const PORT = 8000;
const users = require("./MOCK_DATA.json");
const fs = require("fs");
// Middleware - Plugin
app.use(express.urlencoded({ extended: false }));

// Initial Route
app.get("/", (req, res) => {
  return res.end("This is my Task on REST API");
});

// GET Request For USERS
app.get("/users", (req, res) => {
  const html = `<ul>${users
    .map((user) => `<li>${user.first_name}</li>`)
    .join("")}
  </ul>`;
  return res.send(html);
});
app.get("/api/users", (req, res) => {
  return res.json(users);
});

// GET Request For ID
app
  .route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
  })
  .patch((req, res) => {
    const id = req.params.id;
    const user = req.body;
    users[id] = user;
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
      console.log("Success Edit");

      return res.json({
        status: "Edit success",
      });
    });
  })
  .delete((req, res) => {
    const id = Number(req.params.id);
    const filter = users.filter((user) => user.id !== id && user);

    fs.writeFile("./MOCK_DATA.json", JSON.stringify(filter), (err, data) => {
      console.log("Success Delete");

      return res.json({
        status: "delted success",
        length: filter.length,
      });
    });
  });
// POST Request

app.post("/api/users", (req, res) => {
  const body = req.body;
  users.push({
    ...body,
    id: users.length + 1,
  });
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
    console.log("Success");

    return res.json({
      status: "success",
    });
  });
});

app.listen(PORT, () => console.log(`Server Start at PORT:${PORT}`));
