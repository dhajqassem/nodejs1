const express = require("express");
const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));

const data = [
  {
    name: "Michael Choi",
    createdAt: "23-01-2013",
    message:
      "This is my message This is my message This is my message This is my message This is my message",
  },
  {
    name: "Cory Whiteland",
    createdAt: "15-01-2013",
    message:
      "This is my message This is my message This is my message This is my message This is my message",
  },
  {
    name: "Michael Choi",
    createdAt: "15-01-2013",
    message:
      "This is my message This is my message This is my message This is my message This is my message",
  },
];

app.get("/", (req, res) => {
  res.render("index", { posts: data });
});

app.listen(port, () => console.log(`Server running on port ${port}`));
