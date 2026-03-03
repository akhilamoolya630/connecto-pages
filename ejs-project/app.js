const express = require('express');
const path = require('path');
const app = express();

// Set EJS as the templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Parse URL-encoded bodies (form submissions)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ─── Routes ─────────────────────────────────────────────

// Home
app.get('/', (req, res) => {
  res.render('index', { title: 'Conneto — Connecting Talent with Opportunity' });
});

// About
app.get('/about', (req, res) => {
  res.render('about', { title: 'About — Conneto' });
});

// Contact
app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact — Conneto' });
});

// Sign In
app.get('/signin', (req, res) => {
  res.render('signin', { title: 'Sign In — Conneto' });
});

app.post('/signin', (req, res) => {
  const { email, password } = req.body;
  // TODO: Add authentication logic here
  res.redirect('/dashboard');
});

// Sign Up
app.get('/signup', (req, res) => {
  res.render('signup', { title: 'Sign Up — Conneto' });
});

app.post('/signup', (req, res) => {
  const { name, email, password, role } = req.body;
  // TODO: Add registration logic here
  res.redirect('/dashboard');
});

// Dashboard (protected route — add auth middleware as needed)
app.get('/dashboard', (req, res) => {
  // Example: pass user and stats data to the template
  res.render('dashboard', {
    title: 'Dashboard — Conneto',
    user: { name: 'Student Name' },
    stats: { applications: 5, shortlisted: 2, offers: 1 },
    applications: [
      { role: 'Frontend Developer Intern', company: 'TechStartup Pvt. Ltd.', location: 'Remote', status: 'Shortlisted', statusClass: 'green' },
      { role: 'Marketing Intern', company: 'BrandCo', location: 'Mumbai', status: 'Pending', statusClass: 'orange' },
      { role: 'Data Analyst Intern', company: 'Analytics Hub', location: 'Bangalore', status: 'Applied', statusClass: 'blue' },
    ]
  });
});

// Sign Out
app.get('/signout', (req, res) => {
  // TODO: Clear session/cookies here
  res.redirect('/');
});

// ─── Start Server ────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Conneto server running at http://localhost:${PORT}`);
});

module.exports = app;
