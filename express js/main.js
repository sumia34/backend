const express = require('express');
const path = require('path');

const app = express();
const port = 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ FORCE view engine
app.set('view engine', 'ejs');
//for static files we write it 
app.use(express.static(path.join(__dirname,'public')))

// ✅ FORCE views directory
app.set('views', path.resolve(__dirname, 'views'));

app.get('/about', (req, res) => {
  res.render('index');
});
app.get('/profile/:username', (req, res) => {
  res.send(`welcome,${req.params.username}`);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
