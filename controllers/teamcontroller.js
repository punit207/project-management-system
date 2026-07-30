const Team = require("../models/Team");


// GET ALL MEMBERS

exports.getMembers = async(req,res)=>{

    try{

        const members = await Team.find();

        res.json(members);

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



// ADD MEMBER

exports.addMember = async(req,res)=>{

    try{

        const member = new Team(req.body);

        await member.save();


        res.json({
            success:true,
            message:"Member Added Successfully"
        });

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



// DELETE MEMBER

exports.deleteMember = async(req,res)=>{

    try{

        await Team.findByIdAndDelete(req.params.id);


        res.json({
            message:"Member Deleted"
        });

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};