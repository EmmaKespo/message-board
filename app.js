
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
