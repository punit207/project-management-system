const Task = require("../models/Task");


// Add Task

const addTask = async(req,res)=>{

    try{

        const {
            title,
            description,
            status,
            project
        } = req.body;


        const task = new Task({

            title,
            description,
            status,
            project

        });


        await task.save();


        res.status(201).json({

            success:true,
            message:"Task Added Successfully",
            task

        });


    }
    catch(error){

        res.status(500).json({

            success:false,
            message:error.message

        });

    }

};




// Get Tasks

const getTasks = async(req,res)=>{

    try{

        const tasks = await Task.find();

        res.json(tasks);


    }
    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};




// Delete Task

const deleteTask = async(req,res)=>{

    try{


        await Task.findByIdAndDelete(req.params.id);


        res.json({

            message:"Task Deleted"

        });


    }
    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};



module.exports = {

    addTask,
    getTasks,
    deleteTask

};