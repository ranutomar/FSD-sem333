// Experiment 8: Insert 5 students, find age > 20, update with $set, delete one
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('Error: MONGODB_URI is not set in .env');
  process.exit(1);
}

async function main() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const students = client.db('studentDB').collection('students');

    // 1. Insert 5 student records
    const sampleStudents = [
      { name: 'Aarav', age: 19, course: 'CSE' },
      { name: 'Diya', age: 21, course: 'IT' },
      { name: 'Kabir', age: 22, course: 'CSE' },
      { name: 'Meera', age: 20, course: 'ECE' },
      { name: 'Rohan', age: 23, course: 'CSE' }
    ];
    const insertResult = await students.insertMany(sampleStudents);
    console.log(`1. Inserted ${insertResult.insertedCount} students.`);

    // 2. Find all students older than 20
    const olderThan20 = await students.find({ age: { $gt: 20 } }).toArray();
    console.log('2. Students older than 20:', olderThan20);

    // 3. Update a student's age using $set
    const updateResult = await students.updateOne(
      { name: 'Aarav' },
      { $set: { age: 21 } }
    );
    console.log(`3. Updated Aarav's age (modified: ${updateResult.modifiedCount}).`);

    // 4. Delete one student
    const deleteResult = await students.deleteOne({ name: 'Meera' });
    console.log(`4. Deleted Meera (deleted: ${deleteResult.deletedCount}).`);
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
