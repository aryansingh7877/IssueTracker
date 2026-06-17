const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Issue title is required'],
    trim: true
  },
  owner: {
    type: String,
    required: [true, 'Owner name is required'],
    trim: true
  },
  dueDate: {
    type: String,
    required: [true, 'Due date is required']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true
  },
  priority: {
    type: String,
    required: [true, 'Priority level is required'],
    enum: ['Low', 'Medium', 'High'] 
  },
  dateCreated: {
    type: String, 
    required: true
  },
  status: {
    type: String,
    default: 'Pending',
    enum: ['Pending', 'Resolved', 'Closed'] 
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Issue', issueSchema);
