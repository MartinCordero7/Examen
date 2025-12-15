const port = process.env.PORT || 4010;
const express = require('express');
const app = express();
const mongoose = require('mongoose');

const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/Test/VinylRecords';
mongoose.connect(mongoUri);

const db = mongoose.connection;
db.on('error', (error) => console.error('Mongo connection error:', error));
db.once('open', () => console.log('System connected to MongoDb Database'));
app.use(express.json());

// Public routes (no auth required)
const publicRoutes = require('./routes/public');
app.use('/', publicRoutes);

// Protected API routes (auth required)
const productRoutes = require('./routes/products');



app.listen(port, '0.0.0.0', () => {
    console.log(`Users service is running on port ${port}`);
});

module.exports = app;