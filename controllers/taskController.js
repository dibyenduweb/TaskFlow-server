const Task = require('../models/Task')

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.uid })
    res.json(tasks)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.createTask = async (req, res) => {
  const task = new Task({
    title: req.body.title,
    userId: req.user.uid
  })

  try {
    const newTask = await task.save()
    res.status(201).json(newTask)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

exports.updateTask = async (req, res) => {
  try {
    const updates = {
      ...req.body,
      ...(req.body.startTime && { startTime: new Date(req.body.startTime) }),
      ...(req.body.endTime && { endTime: new Date(req.body.endTime) }),
      ...(req.body.dueDate && { dueDate: new Date(req.body.dueDate) })
    };

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.uid },
      updates,
      { new: true }
    );
    
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ 
      _id: req.params.id, 
      userId: req.user.uid 
    })
    
    if (!task) return res.status(404).json({ message: 'Task not found' })
    res.json({ message: 'Task deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.completeTask = async (req, res) => {
  try {
    const { remarks } = req.body;
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.uid },
      { 
        completed: true,
        completedAt: new Date(),
        remarks
      },
      { new: true }
    );
    
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Add these new methods
exports.updateStatus = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.uid },
      { status: req.body.status },
      { new: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteCompleted = async (req, res) => {
  try {
    await Task.deleteMany({ 
      userId: req.user.uid,
      status: 'completed'
    });
    res.json({ message: 'Completed tasks deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};