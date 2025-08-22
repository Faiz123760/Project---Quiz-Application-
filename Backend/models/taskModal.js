const mongoose = require('mongoose')
const taskSchema = new mongoose.Schema({

    taskTitle: { type: String, required: true },
    taskDesc: { type: String, required: true },
    status: { type: String, enum: ['pending', 'complete', 'due'], default: 'pending' },
    date: { type: Date, required: true, default: Date.now },
    priority: { type: String, enum: ['low', 'medium', 'urgent'], default: 'low' },
    endDate: { type: Date }
});

const TaskModel = mongoose.model('Task', taskSchema)

module.exports = { TaskModel }