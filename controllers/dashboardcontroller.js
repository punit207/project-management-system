const Project = require("../models/Project");
const Task = require("../models/Task");


const getDashboard = async(req,res)=>{

    try{


        const totalProjects = await Project.countDocuments();


        const completedProjects = await Project.countDocuments({
            status:"Completed"
        });


        const pendingProjects = await Project.countDocuments({
            status:"Pending"
        });



        const totalTasks = await Task.countDocuments();



        const recentProjects = await Project.find()
        .sort({
            createdAt:-1
        })
        .limit(5);



        res.json({

            success:true,

            totalProjects,

            completedProjects,

            pendingProjects,

            totalTasks,

            recentProjects

        });



    }
    catch(error){


        res.status(500).json({

            success:false,
            message:error.message

        });


    }

};



module.exports = {
    getDashboard
};