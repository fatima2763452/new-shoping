const mongoose = require('mongoose');

const mongoUrl = process.env.MONGO_URL_606060 || "mongodb+srv://jaypalsinghchouhan2008_db_user:wY3aSciunTApOZ5Q@cluster0.eya39fg.mongodb.net/token_606060?appName=Cluster0";

const conn = mongoose.createConnection(mongoUrl);

conn.on('connected', () => {
  console.log('Connected to 606060 MongoDB database successfully');
});

conn.on('error', (err) => {
  console.error('606060 MongoDB connection error:', err);
});

module.exports = conn;
