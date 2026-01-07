var createError = require('http-errors');
var express = require('express');
var path = require('path');
const app = express();
const cors = require('cors')
const indexRouter = require('./routes/index.js');


app.use(express.static(path.join(__dirname, 'public')))
app.use(cors())
app.disable('x-powered-by')
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(indexRouter);

app.use(function (req,res) {
   res.sendFile(path.join(__dirname,'public/404.html'))
});
module.exports = app