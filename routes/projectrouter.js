const express = require("express");

const router = express.Router();

console.log("✅ Project Router Loaded");


const {
    addProject,
    getProjects,
    getProject,
    updateProject,
    deleteProject
} = require("../controllers/projectController");


// Add Project
router.post("/add", addProject);


// Get All Projects
router.get("/", getProjects);


// Get Single Project
router.get("/:id", getProject);


// Update Project
router.put("/:id", updateProject);


// Delete Project
router.delete("/:id", deleteProject);


module.exports = router;