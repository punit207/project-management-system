const mongoose = require("mongoose");

const timelineSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        enum: ["Started", "In Progress", "Completed"],
        default: "Started"
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Timeline", timelineSchema);