const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const { registerUser, loginUser } = require("./controllers/authControllers");

dotenv.config();

const app = express();
app.use(express.json());

app.post("/api/auth/register", registerUser);
app.post("/api/auth/login", loginUser);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
