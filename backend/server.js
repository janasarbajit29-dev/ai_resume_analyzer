const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const analysisRoutes = require('./routes/analysisRoutes');

// .env ফাইল থেকে কনফিগারেশন লোড করা
dotenv.config();

const app = express();

// Middleware সেটআপ
app.use(cors()); // ফ্রন্টএন্ড থেকে ব্যাকএন্ডে ডেটা পাঠানোর অনুমতি দেয়
app.use(express.json()); // JSON ডেটা পড়ার জন্য

// আপলোড করা ফাইলগুলো যাতে ইউজার বা ফ্রন্টএন্ড দেখতে পারে
app.use('/uploads', express.static('uploads'));

// আপনার এপিআই রুটগুলো কানেক্ট করা
app.use('/api', analysisRoutes);

// বেসিক চেক করার জন্য একটি রুট
app.get('/', (req, res) => {
    res.send('AI Resume Analyzer Server is Running! 🚀');
});

// সার্ভার স্টার্ট করা
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});