const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            maxLength: 50,
        },
        description: {
            type: String,
            maxLength: 50,
            default: ''
        },
        completed: {
            type: Boolean,
            default: false
        },
        createdAt: {
            type: Date,
            default: Date.now(),
        },
        updatedAtAt:{
            type: Date,
            required: true,
            default: Date.now(),
        }
    }
);

module.exports = mongoose.model('Todo', todoSchema);