const mongoose = require('mongoose');

async function connect(uri) {
  const mongoUri =process.env.MONGODB_URI;
  await mongoose.connect(mongoUri, {
    autoIndex: true,
  });
  return mongoose.connection;
}

module.exports = { connect };
