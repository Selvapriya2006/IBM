const express = require('express');
const app = express();
const PORT = 3000; // Neenga anuppiya screenshot-il ulla port

app.use(express.json());

let students = [];

// Intha route thaan unga screenshot-il ulla message-ai anuppum
app.get('/', (req, res) => {
    res.send('Student Management API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});