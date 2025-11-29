const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

mongoose.connect('mongodb://localhost:27017/STOCK-MANAGEMENT')
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const inwardRouter = require('./Router/inwardRouter');
const dispatchRouter = require('./Router/dispatchRouter');
const stockRouter = require('./Router/stockRouter');

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

app.use(express.json());

app.use('/api/inward', inwardRouter);
app.use('/api/dispatch', dispatchRouter);
app.use('/api/stock', stockRouter);

app.listen(4000, () => console.log('Listening on port 4000'));
