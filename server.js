 const cors = require("cors");
 const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

// Middleware
 app.use(cors({
    origin: "http://127.0.0.1:5500"
}));
 app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Public Folder
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/api/auth", require("./routes/authrouter"));
app.use("/projects", require("./routes/projectrouter"));
app.use("/tasks", require("./routes/taskrouter"));
app.use("/dashboard", require("./routes/dashboardrouter"));
app.use("/timeline", require("./routes/timelinerouter"));
app.use("/team", require("./routes/teamrouter"));
 console.log("🔥 NEW TIMELINE ROUTER LOADED");

// Home
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"));
});

// MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("✅ MongoDB Connected");
})
.catch(err => {
    console.log(err);
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server Running on http://localhost:${PORT}`);
});