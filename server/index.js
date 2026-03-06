const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const workerRoutes = require('./routes/workers');
const jobRoutes = require('./routes/jobs');

app.use('/api/workers', workerRoutes);
app.use('/api/jobs', jobRoutes);

// Basic Route
app.get('/', (req, res) => {
    res.send('FixIt NG API (Supabase) is running...');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
