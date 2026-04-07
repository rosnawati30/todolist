const todoServices = require("../services/todoService")

exports.createTodo = async (req, res, next) => {
  try{
    const {task} = req.body

    const result = await todoServices.postTodoService(task)

    res.status(201).json({
      success: true,
      data: result
    })
  } 
  catch(err){
    next(err)
  }
}

exports.readAllTodo = async (req, res, next) => {
  try{
    const result = await todoServices.getTodosService()

    res.status(200).json({
      success: true,
      data: result
    })
  }
  catch(err){
    next(err)
  }
}

exports.readTodoById = async (req, res, next) => {
  try{
    const {id} = req.params

    const result = await todoServices.getTodoByIdService(id)

    res.status(200).json({
      success: true,
      data: result
    })
  }
  catch(err){
    next(err)
  }
}

exports.editTodo = async (req, res, next) => {
  try{
    const {id} = req.params
    const {task} = req.body

    const result = await todoServices.updateTodoService(id, task)

    res.status(200).json({
      success: true,
      data: result
    })
  }
  catch(err){
    next(err)
  }
}

exports.editStatus = async (req, res, next) => {
  try{
    const {id} = req.params
    const {is_completed} = req.body

    const result = await todoServices.updateStatusService(id, is_completed)

    res.status(200).json({
      success: true,
      data: result
    })
  }
  catch(err){
    next(err)
  }
}

exports.removeTodo = async (req, res, next) => {
  try{
    const {id} = req.params

    const result = await todoServices.deleteTodoService(id)

    res.status(200).json({
      success: true,
      data: result
    })
  }
  catch(err){
    next(err)
  }
}
