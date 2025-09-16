const express = require('express');
const todosRoute = express.Router();
const authenticate = require('../middlewear/auth');
const { todos } = require('../data/data');

todosRoute.get('/', authenticate, (req, res) => {
    const filteredTodos = req.user ? todos.filter(t => t.userId === req.user.id) : [];
    res.json(filteredTodos);
});

todosRoute.post('/', authenticate, (req, res) => {
    const { task } = req.body;
    const newTodo = { id: Date.now(), task, completed: false, userId: req.user.id };
    todos.push(newTodo);
    res.status(201).json(newTodo);
})

todosRoute.put('/:id', authenticate, (req, res) => {
    const { id } = req.params;
    const { task, completed } = req.body;
    const todo = todos.find(t => t.id == id);
    if (todo) {
        if (req.user.id !== todo.userId) {
            return res.status(403).json({ message: 'Forbidden' });
        }
        todo.task = task !== undefined ? task : todo.task;
        todo.completed = completed !== undefined ? completed : todo.completed;
        res.json(todo);
    } else {
        res.status(404).json({ message: 'Todo not found' });
    }
});

todosRoute.delete('/:id', authenticate, (req, res) => {
    const { id } = req.params;
    const index = todos.findIndex(t => t.id == id);
    if (index !== -1) {
        if (req.user.id !== todos[index].userId) {
            return res.status(403).json({ message: 'Forbidden' });
        }
        todos.splice(index, 1);
        res.status(204).end();
    } else {
        res.status(404).json({ message: 'Todo not found' });
    }
});

module.exports = todosRoute;