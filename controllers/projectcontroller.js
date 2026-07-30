const Project = require("../models/Project");

// Add Project
const addProject = async (req, res) => {

    try {

        console.log("========== ADD PROJECT ==========");
        console.log("REQ BODY:", req.body);

        const { title, description, status } = req.body;

        const project = new Project({
            title,
            description,
            status
        });

        await project.save();

        console.log("✅ Saved ID:", project._id);

        const allProjects = await Project.find();

        console.log("📦 Total Projects:", allProjects.length);
        console.log(allProjects);

        res.status(201).json({
            success: true,
            message: "Project Added Successfully",
            project
        });

    } catch (err) {

        console.log("❌ ERROR:", err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

// Get All Projects
const getProjects = async (req, res) => {

    try {

        const projects = await Project.find().sort({ createdAt: -1 });

        console.log("📂 GET PROJECTS:", projects);

        res.json(projects);

    } catch (err) {

        console.log("❌ GET ERROR:", err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

// Get One Project
const getProject = async (req, res) => {

    try {

        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                message: "Project Not Found"
            });
        }

        res.json(project);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });

    }

};

// Update Project
const updateProject = async (req, res) => {

    try {

        const project = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({
            success: true,
            message: "Project Updated",
            project
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

// Delete Project
const deleteProject = async (req, res) => {

    try {

        await Project.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Project Deleted Successfully"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

module.exports = {
    addProject,
    getProjects,
    getProject,
    updateProject,
    deleteProject
};