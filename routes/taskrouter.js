
 const express = require("express");

const router = express.Router();
console.log("NEW TASK ROUTER LOADED");
const {
    addTask,
    getTasks,
    deleteTask
} = require("../controllers/taskController");


// Add Task
router.post("/add", addTask);


// Get All Tasks
router.get("/", getTasks);


// Delete Task
router.delete("/:id", deleteTask);


module.exports = router;