const express =require('express')


const app = express()
app.use(express.json())

const tasks =[]

app.post('/task', (req,res)=>{

    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ message: 'Bad Request: Task data cannot be empty' })
    }

    tasks.push(req.body)
   res.status(201).json({message: 'task added'})
    
})



app.get('/task',(req,res)=>{
   res.status(200).json({message: 'tasks fetched successfully',tasks: tasks})

})
app.patch('/task/:index',(req,res)=>{
    const index = req.params.index
    if (!tasks[index]) {
        return res.status(404).json({ message: 'task not found' })
    }

    if (!req.body.description) {
        return res.status(400).json({ message: 'Bad Request: Description is required' })
    }

    const description = req.body.description
    tasks[index].description = description
    res.status(200).json({message: 'task description updated successfully'})
})

app.delete('/task/:index', (req,res)=>{
    const index = req.params.index
    if (!tasks[index]) {
        return res.status(404).json({ message: 'tasks not found' })
    }
    tasks.splice(index, 1)
    res.status(200).json({message: 'task deleted successfully'})
})

app.put('/task/:index', (req,res)=>{
    const index = req.params.index
    if (!tasks[index]) {
        return res.status(404).json({ message: 'task not found' })
    }
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ message: 'Bad Request: Task data cannot be empty' })
    }

    const note = req.body
    tasks[index] = note
    res.status(200).json({message: 'task updated successfully'})
})


module.exports = app