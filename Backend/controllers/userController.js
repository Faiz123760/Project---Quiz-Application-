const { TaskModel } = require('../models/taskModal')
const path = require('path')
const fs = require("fs");



const taskController = async function(req, res) {
    try {
        if (req.method === 'POST') {
            console.log("Task Data Received...");

            const { taskTitle, taskDesc, priority, endDate } = req.fields;

            // Validation (optional)
            if (!taskTitle || !taskDesc) {
                return res.json({ success: false, message: "Title and Description are required." });
            }

            const newTask = new TaskModel({
                taskTitle,
                taskDesc,
                priority: priority || 'low', // Optional, fallback to default
                endDate: endDate ? new Date(endDate) : undefined, // Convert to Date object if provided
            });

            await newTask.save();

            res.status(201).json({
                success: true,
                message: "Task added successfully.",
                task: newTask
            });

        } else {
            res.json({ success: false, message: "Method Not Allowed" });
        }

    } catch (error) {
        console.error("Error inserting task:", error);
        res.json({ success: false, message: "Server Error", error: error.message });
    }
};

const getAllTasks = async(req, res) => {
    try {
        const tasks = await TaskModel.find();
        res.json({ success: true, tasks });
    } catch (err) {
        console.error("Error fetching tasks:", err);
        res.json({ success: false, message: "Server error" });
    }
};


module.exports = { taskController, getAllTasks }