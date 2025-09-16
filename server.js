const express = require('express');

const app = express();

app.use(express.json());

// Simple token-based authentication middleware for every endpoint
// app.use((req, res, next) => {
//     const token = req.headers['authorization'];
//     if (token) {
//         const user = users.find(u => u.token === token);
//         if (user) {
//             req.user = user;
//             return next();
//         }
//     }
//     res.status(401).json({ message: 'Unauthorized' });
// });

app.use('/todos', require('./routes/todosRoute'));

app.listen(8080, () => console.log('Server is running on http://localhost:8080'));