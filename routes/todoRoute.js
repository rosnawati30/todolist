const express = require('express')
const router = express.Router()

const todoControllers = require('../controllers/todoController')

router.post('/todos', todoControllers.createTodo)

router.get('/todos', todoControllers.readAllTodo)

router.get('/todos/:id', todoControllers.readTodoById)

router.put('/todos/:id', todoControllers.editTodo)

router.patch('/todos/:id/status', todoControllers.editStatus)

router.delete('/todos/:id', todoControllers.removeTodo)

module.exports = router