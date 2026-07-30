const Timeline = require("../models/timeline");

// Add Timeline
exports.addTimeline = async (req, res) => {

    try {

        const timeline = new Timeline(req.body);

        await timeline.save();

        res.status(201).json({
            message: "Timeline Added Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Get Timeline
exports.getTimeline = async (req, res) => {

    try {

        const timelines = await Timeline.find().sort({ date: 1 });

        res.json(timelines);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Delete Timeline
exports.deleteTimeline = async (req, res) => {

    try {

        await Timeline.findByIdAndDelete(req.params.id);

        res.json({
            message: "Timeline Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
 