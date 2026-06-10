require("dotenv").config();
require("./models/post.model");
const app = require("./app");
const sequelize = require("./config/sequelize");

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Sequelize connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Sequelize connection failed:", error.message);
  }
}

startServer();