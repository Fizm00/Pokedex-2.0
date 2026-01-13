const mongoose = require('mongoose');
require('dotenv').config();

const clearDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');
    
    await mongoose.connection.collection('users').drop();
    console.log('Users collection dropped.');
    

    process.exit();
  } catch (err) {
    if (err.code === 26) {
      console.log('Collection not found (already empty).');
    } else {
      console.error(err);
    }
    process.exit(1);
  }
};

clearDb();
