const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('./routes/user');

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb+srv://radha:radha@cluster0.cs2thch.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Mount Routes
app.use('/', userRoutes);

app.use((req, res) => {
  res.status(404).json({ errors: [{ msg: 'Route not found' }] });
});

// Start Server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});