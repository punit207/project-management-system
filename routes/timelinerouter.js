const express = require("express");
const router = express.Router();

console.log("🔥 NEW TIMELINE ROUTER LOADED");

const {
    getTimeline,
    addTimeline,
    deleteTimeline
} = require("../controllers/timelineController");


router.get("/", (req,res)=>{
    console.log("🔥 GET TIMELINE HIT");
    getTimeline(req,res);
});


router.post("/", (req,res)=>{
    console.log("🔥 POST TIMELINE HIT");
    addTimeline(req,res);
});


router.delete("/:id", (req,res)=>{
    console.log("🔥 DELETE TIMELINE HIT");
    deleteTimeline(req,res);
});


module.exports = router;
