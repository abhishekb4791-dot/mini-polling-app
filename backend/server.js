const express = require("express");
const cors = require("cors");
const pollRoutes = require("./routes/pollRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Root route for testing
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Poll routes
app.use("/polls", pollRoutes);

// Make sure the log matches the actual port
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
