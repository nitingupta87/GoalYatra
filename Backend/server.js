const express = require('express');
const mongoose = require("mongoose");
const cors = require('cors');
const registeredUsers = require('./register.js');
const goalsData = require('./goals.js');

const app = express();
app.use(cors());
app.use(express.json());


/* ---------------- LOGIN ---------------- */
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await registeredUsers.findOne({ email });
  
  if (!user) return res.json("No record exists");
  if (user.password !== password) return res.json("The password is incorrect");
  
  res.json("Success");
});

/* ---------------- REGISTER ---------------- */
app.post('/register', async (req, res) => {
  const { email } = req.body;
  const existingUser = await registeredUsers.findOne({ email });
  
  if (existingUser) return res.json("Already");
  
  const user = await registeredUsers.create(req.body);
  res.json(user); 
});

/* ---------------- GOALS ---------------- */
app.post('/goaldata', async (req, res) => {
  try {
    const goal = await goalsData.create(req.body);
    res.json(goal);
  } catch (err) {
    res.status(500).json(err);
  }
});

app.get('/goaldata', async (req, res) => {
  const { email } = req.query;

  try {
    const goals = await goalsData.find({ userEmail: email });
    res.json(goals);
  } catch (err) {
    res.status(500).json(err);
  }
});


/* ---------------- TASKS ---------------- */

// Add task
app.post('/goal/:id/task', async (req, res) => {
  try {
    const goal = await goalsData.findById(req.params.id);
    
    if (!goal) return res.status(404).json("Goal not found");
    
    if (!goal.tasks) goal.tasks = [];
    
    goal.tasks.push(req.body);
    await goal.save();
    
    res.json(goal);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Update task status
app.put('/goal/:goalId/task/:taskIndex', async (req, res) => {
  try {
    const { goalId, taskIndex } = req.params;
    const { status } = req.body;
    
    const goal = await goalsData.findById(goalId);
    if (!goal) return res.status(404).json("Goal not found");
    
    if (!goal.tasks[taskIndex])
      return res.status(404).json("Task not found");
    
    goal.tasks[taskIndex].status = status;
    await goal.save();
    
    res.json(goal);
  } catch (err) {
    res.status(500).json(err);
  }
});

mongoose.connect(
  "mongodb+srv://GoalYatra:%40GoalYatra_2631@goalyatra.hdxpxpq.mongodb.net/MyGoals?retryWrites=true&w=majority"
)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

/* ---------------- SERVER ---------------- */
app.listen(3001, () => {
  console.log("Server is running on port 3001");
});
