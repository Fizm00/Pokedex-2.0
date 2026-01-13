const mongoose = require('mongoose');
require('dotenv').config();

const checkIndexes = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');
    
    const indexes = await mongoose.connection.collection('users').indexes();
    console.log('Indexes on users collection:', JSON.stringify(indexes, null, 2));

    process.exit();
  } catch (err) {
    console.error("Error:", err);
    process.exit(1);
  }
};

checkIndexes();
