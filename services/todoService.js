const supabase = require('../config/supabaseClient')

exports.postTodoService = async (task) => {
    if(!task){
        const err = new Error('Task is required')
        err.statusCode = 400
        throw err
    }

    const {data, error} = await supabase
        .from('todos')
        .insert([
            {
                task,
                is_completed: false
            }
        ])
        .select()

    if(error){
        throw error
    }

    return data[0]
}

exports.getTodosService = async () => {
    const {data, error} = await supabase
        .from('todos')
        .select('*')
        .order('created_at', {ascending:false})

    if(error){
        throw error
    }

    return data
}

exports.getTodoByIdService = async (id) => {
    const {data, error} = await supabase
        .from('todos')
        .select('*')
        .eq('id', id)
        .single()

    if(error){
        const err = new Error('Task not found')
        err.statusCode = 404
        throw err
    }

    return data
}

exports.updateTodoService = async (id, task) => {
    if(!id){
        const err = new Error('ID is required')
        err.statusCode = 400
        throw err
    }

    if(!task){
        const err = new Error('Task is required')
        err.statusCode = 400
        throw err
    }
    const {data, error} = await supabase
        .from('todos')
        .update({
            task,
            updated_at: new Date()
        })
        .eq('id', id)
        .select()
    
    if(error){
        throw error
    }

    if(!data || data.length === 0){
        const err = new Error('Task not found')
        err.statusCode = 404
        throw err
    }

    return data[0]
}

exports.updateStatusService = async (id, is_completed) => {
    if(!id){
        const err = new Error('ID is required')
        err.statusCode = 400
        throw err
    }

    if(typeof is_completed !== 'boolean'){
        const err = new Error('is_completed must be boolean')
        err.statusCode = 400
        throw err
    }

    const {data, error} = await supabase
        .from('todos')
        .update({
            is_completed,
            updated_at: new Date()
        })
        .eq('id', id)
        .select()

    if(error){
        throw error
    }

    if(!data || data.length === 0){
        const err = new Error('Task not found')
        err.statusCode = 404
        throw err
    }

    return data[0]
}

exports.deleteTodoService = async (id) => {
    if(!id){
        const err = new Error('ID is required')
        err.statusCode = 400
        throw err
    }

    const {data, error} = await supabase
        .from('todos')
        .delete()
        .eq('id', id)
        .select()

    if(error){
        throw error
    }

    if(!data || data.length === 0){
        const err = new Error('Task not found')
        err.statusCode = 404
        throw err
    }

    return {
        message: 'Deleted successfully'
    }
}

