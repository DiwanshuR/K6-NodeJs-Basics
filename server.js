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

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});