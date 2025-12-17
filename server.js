const express = require('express');
const path = require('path');
const dryadGenerator = require('./lib/dryadGenerator');

const app = express();
const PORT = process.env.PORT || 3000;

// Set up EJS as the template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Parse JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home page
app.get('/', (req, res) => {
    res.render('index');
});

// Generate new DRYAD sheet data (API endpoint)
app.get('/api/generate', (req, res) => {
    const dryadData = dryadGenerator.generate();
    res.json(dryadData);
});

// 8.5x11 Letter size printable
app.get('/print/letter', (req, res) => {
    const dryadData = dryadGenerator.generate();
    res.render('print-letter', { dryad: dryadData });
});

// 7.5x5.1 size printable
app.get('/print/medium', (req, res) => {
    const dryadData = dryadGenerator.generate();
    res.render('print-medium', { dryad: dryadData });
});

// Custom generation with seed
app.post('/api/generate', (req, res) => {
    const { seed } = req.body;
    const dryadData = dryadGenerator.generate(seed);
    res.json(dryadData);
});

// Start server
app.listen(PORT, () => {
    console.log(`DRYAD Generator running at http://localhost:${PORT}`);
});
