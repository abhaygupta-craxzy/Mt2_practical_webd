const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

function sendPage(res, filename) {
    fs.readFile(path.join(__dirname, 'public', filename), 'utf8', (err, data) => {
        if (err) {
            res.status(500).send('Error loading page');
            return;
        }
        res.type('html').send(data);
    });
}

app.get('/', (req, res) => sendPage(res, 'home.html'));
app.get('/services', (req, res) => sendPage(res, 'service.html'));
app.get('/gallery', (req, res) => sendPage(res, 'gallery.html'));

app.use((req, res) => {
    res.status(404).send('Page not found');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
