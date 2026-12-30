// Experiment 7: Connect to MongoDB and create studentDB database with students collection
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
    console.log('Connected to MongoDB!');

    const db = client.db('studentDB');
    const collections = await db.listCollections({ name: 'students' }).toArray();

    if (collections.length === 0) {
      await db.createCollection('students');
      console.log('Created collection "students" in database "studentDB".');
    } else {
      console.log('Collection "students" already exists in database "studentDB".');
    }
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error('MongoDB connection failed:', err.message);
  process.exit(1);
});
