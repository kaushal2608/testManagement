const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes')
const testRoutes = require('./routes/testRoutes')
const questionRoutes = require('./routes/questionRoutes');
const authenticateToken = require('./middleware/authMiddleware');



dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use('/uploads', express.static('uploads'));

// MongoDB Connection
connectDB();

app.use('/api', authRoutes);
app.use('/api', authenticateToken, testRoutes);
app.use('/api', questionRoutes);


// Start server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${ process.env.PORT || 5000}`);
});