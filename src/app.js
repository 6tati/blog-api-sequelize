const express = require("express");
const cors = require("cors");
const postsRoutes = require("./routes/posts.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Blog API is running" });
});
app.use("/posts", postsRoutes);

module.exports = app;