const express = require('express');
const router = express.Router();
const Issue = require('../models/issueSchema'); 


router.post('/', async (req, res) => {
  try {
    const newIssue = new Issue({
      title: req.body.title,
      owner: req.body.owner,
      dueDate: req.body.dueDate,
      description: req.body.description,
      priority: req.body.priority,
      dateCreated: req.body.dateCreated,
      status: req.body.status || 'Pending'
    });
    const savedIssue = await newIssue.save();
    res.status(201).json(savedIssue);
  } catch (error) { 
    console.error(error);
    res.status(400).json({ message: "failed to save", error: error.message });     
  }
});


router.get('/', async (req, res) => {
  try {
    const issues = await Issue.find();
    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: "error in loading issues", error: error.message });
  }
});

router.patch('/:id', async (req, res) => {
  try {
    const updatedIssues = await Issue.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedIssues);
  } catch (error) { 
    res.status(400).json({ message: "Error updating issues", error: error.message });
  }
});


router.delete('/:id', async (req, res) => {
  try {
    await Issue.findByIdAndDelete(req.params.id);
    res.json({ message: `Deleted` });
  } catch (err) {
    res.status(400).json({ error: err.message }); 
  }
});

module.exports = router;
