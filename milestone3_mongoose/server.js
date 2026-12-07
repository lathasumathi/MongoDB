const express = require("express");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskroutes");

const app = express();

// Read JSON data from requests
app.use(express.json());

// Test route
app.get("/test", (req, res) => {
  res.send("Server is working!");
});

// Task API routes
app.use("/api/tasks", taskRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.message);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// Start the server
async function startServer() {
  try {
    // Connect to MongoDB
    await connectDB();

    // Start Express server
    app.listen(3000, () => {
      console.log("Server started on port 3000");
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
}

startServer();
