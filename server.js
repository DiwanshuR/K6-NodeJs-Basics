import express from 'express';

const app = express();

app.get('/users', (req, res) => {
    res.json({
        success: true,
        data : [
            { id: 1, name: "Diwanshu"},
            {id: 2, name: "John"},
            {id: 3, name: "Don"}
        ]
    });
});


app.get('/users/:id', (req, res) => {

    const userId = Number(req.params.id);

    const users = [
        { id: 1, name: "Diwanshu" },
        { id: 2, name: "John" },
        { id: 3, name: "Don" }
    ];

    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    res.json({
        success: true,
        data: user
    });
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});