const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname)));

app.use(express.urlencoded({ extended: true }));

app.get('/submit-get', (req, res) => {

    const name = req.query.name;
    const branch = req.query.branch;
    const semester = req.query.semester;

    const htmlResponse = `
        <div class="output">
            <h2>Student Details (GET)</h2>
            <p>Name: <b>${name}</b></p>
            <p>Branch: <u>${branch}</u></p>
            <p>Semester: ${semester}</p>
            <br>
            <a href="/">Return to Form</a>
        </div>
    `;

    res.send(htmlResponse);
});

app.post('/submit-post', (req, res) => {

    const name = req.body.name;
    const branch = req.body.branch;
    const semester = req.body.semester;

    const htmlResponse = `
        <div class="output">
            <h2>Student Details (POST)</h2>
            <p>Name: <b>${name}</b></p>
            <p>Branch: <u>${branch}</u></p>
            <p>Semester: ${semester}</p>
            <br>
            <a href="/">Return to Form</a>
        </div>
    `;

    res.send(htmlResponse);
});

app.listen(port, () => {
    console.log(`Student information server started at http://localhost:${port}`);
    console.log(`Open http://localhost:${port}/index.html in your browser`);
});