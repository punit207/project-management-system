const express = require("express");

const router = express.Router();

console.log("🔥 NEW DASHBOARD FILE RUNNING");


const {
    getDashboard
} = require("../controllers/dashboardController");


router.get("/", getDashboard);


module.exports = router;