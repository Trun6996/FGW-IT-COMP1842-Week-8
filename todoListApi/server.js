const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Task = require('./api/models/todoListModel'); // load model

mongoose.Promise = global.Promise;
mongoose.connect('mongodb://localhost:27017/todoListDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// 🔹 import route đúng cách
const routes = require('./api/routes/todoListRoutes'); 
routes(app); // ✅ dòng này chỉ hoạt động nếu file kia export đúng function

app.listen(port, () => {
  console.log('Todo list RESTful API server started on: ' + port);
});
