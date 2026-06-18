
const express = require('express');
const app = express();
const path = require('path');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));

const messages = [
  { text: "Hi there!", user: "Amando", added: new Date() },
  { text: "Hello World!", user: "Charles", added: new Date() }
];

// Handle standard root directory request access
app.get('/', (req, res) => {
  // Render index.ejs layout while securely passing state variables into locals
  res.render('index', { title: 'Mini Messageboard', messages: messages });
});



// Display form layout when users visit the message creation endpoint
app.get('/new', (req, res) => {
  res.render('form');
});

// Intercept incoming submitted payload data from the message board form
app.post('/new', (req, res) => {
  // Destructure specific field parameters mapped directly from input elements
  const { messageText, messageUser } = req.body;
  
  // Create object data structure instance and push directly into current array storage
  messages.push({ 
    text: messageText, 
    user: messageUser, 
    added: new Date() 
  });
  
  // Force client browser redirect to route to avoid re-submission bugs on manual page reload
  res.redirect('/');
});

