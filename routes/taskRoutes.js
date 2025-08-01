const express = require('express')
const router = express.Router()
const taskController = require('../controllers/taskController')
const authMiddleware = require('../middlewares/authMiddleware')
router.post('/:id/complete', authMiddleware, taskController.completeTask);
// Add these new routes
router.patch('/:id/status', authMiddleware, taskController.updateStatus);
router.delete('/completed', authMiddleware, taskController.deleteCompleted);
router.get('/', authMiddleware, taskController.getTasks)
router.post('/', authMiddleware, taskController.createTask)
router.put('/:id', authMiddleware, taskController.updateTask)
router.delete('/:id', authMiddleware, taskController.deleteTask)

module.exports = router