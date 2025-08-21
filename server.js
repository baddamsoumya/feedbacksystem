// server/server.js
require('dotenv').config(); 
console.log("Loaded JWT_SECRET:", process.env.JWT_SECRET);

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const feedbackRoutes = require('./routes/Feedback');



const app = express();
app.use(express.json());
app.use(cors());
app.use('/api', authRoutes); 
app.use('/api/feedback', feedbackRoutes);






// DB connection
mongoose.connect("mongodb+srv://baddamsoumya07:soumya07@cluster0.k3mkep3.mongodb.net/feedback?retryWrites=true&w=majority&appName=Cluster0", {
useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ DB connection error:", err));

// Sample route
app.get('/', (req, res) => {
  res.send('Feedback Collection System Backend is running');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
