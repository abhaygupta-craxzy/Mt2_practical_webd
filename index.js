
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.get('/', (req, res) => {
    fs.readFile(path.join(__dirname, 'public', 'home.html'), 'utf8', (err, data) => {
        if (err) {
            res.status(500).send('Error loading page');
        } else {
            res.send(data);
        }
    });
});

app.get('/services', (req, res) => {
    fs.readFile(path.join(__dirname, 'public', 'service.html'), 'utf8', (err, data) => {
        if (err) {
            res.status(500).send('Error loading page');
        } else {
            res.send(data);
        }
    });
});

app.get('/gallery', (req, res) => {
    fs.readFile(path.join(__dirname, 'public', 'gallery.html'), 'utf8', (err, data) => {
        if (err) {
            res.status(500).send('Error loading page');
        } else {
            res.send(data);
        }
    });
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
