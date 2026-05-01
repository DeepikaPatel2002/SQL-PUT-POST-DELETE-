
const express = require('express');
const db = require('./utils/db-connection');
const studentRoutes = require('./routes/studentRoutes');
const app = express();

app.use(express.json());
app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use('/students', studentRoutes);

app.listen(5000, (err) => {
   
    console.log(`Server is running at http://localhost:5000`);
});