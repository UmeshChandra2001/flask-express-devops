const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>Express Frontend Running</h1>
        <h2>DevOps Assignment Successful</h2>
        <p>Flask API available at /api</p>
    `);
});

app.listen(3000, '0.0.0.0', () => {
    console.log('Server running on port 3000');
});
