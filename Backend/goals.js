const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    name: String,
    deadline: Date,
    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    }
});

const goalsData = new mongoose.Schema({
    title: String,
    description: String,
    deadline: Date,
    category: String,
    userEmail: String, 
    tasks: [taskSchema]   
});

module.exports = mongoose.model("goalsData", goalsData);
