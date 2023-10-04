const mongoose = require('mongoose');

const databaseConnect = () => {
    mongoose
  .connect(
    'REDACTED_MONGODB_URI'
  )
  .then(() => console.log('Connected to MongoDB'))
}

module.exports = databaseConnect;