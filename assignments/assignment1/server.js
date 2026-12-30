const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('Error: MONGODB_URI is not set in .env');
  process.exit(1);
}

mongoose.connect(uri)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  rollno: Number
});

const Student = mongoose.model('Student', studentSchema);

app.post('/add-student', async (req, res) => {
  try {
    const student = new Student({
      name: req.body.name,
      email: req.body.email,
      rollno: req.body.rollno
    });
    await student.save();
    res.send('Student saved successfully!');
  } catch (err) {
    res.status(500).send('Error saving student');
  }
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));
