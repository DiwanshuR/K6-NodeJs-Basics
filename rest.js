import express from 'express';

const app = express();

app.use(express.json());

let users = [
    { id: 1, name: "Diwanshu" },
    { id: 2, name: "John" },
    { id: 3, name: "Don" }
];  

app.get('/users', (req, res) => {
    res.json({
        success: true,
        data: users
    });
});

app.post('/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };
    users.push(newUser);
    res.status(201).json({
        success: true,
        data: newUser
    });
});

app.listen(3001, () => {
    console.log('Server is running on port 3001');
});
