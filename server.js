const express = require('express');
const fs = require('fs');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const app = express();

app.use(express.json());
app.use(cors());

const DATA_FILE = './data/reviews.json';

function getReviews() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data || '[]');
  } catch (err) {
    console.error('Error reading reviews.json:', err);
    return [];
  }
}

function saveReviews(reviews) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(reviews, null, 2));
}

// ✅ Task 1: Add new review
app.post('/api/reviews', (req, res) => {
  const { title, reviewer, rating, comment } = req.body;

  if (!title || !reviewer) {
    return res.status(400).json({ error: 'Title and reviewer are required' });
  }

  const numRating = Number(rating);
  if (isNaN(numRating) || numRating < 1 || numRating > 5) {
    return res.status(400).json({ error: 'Rating must be between 1 and 5' });
  }

  const reviews = getReviews();
  const newReview = {
    id: uuidv4(),
    title,
    reviewer,
    rating: numRating || 3,
    comment: comment || '',
    createdAt: new Date().toISOString()
  };

  reviews.push(newReview);
  saveReviews(reviews);

  res.status(201).json(newReview);
});

// ✅ Task 2: Get all reviews
app.get('/api/reviews', (req, res) => {
  try {
    const reviews = getReviews();
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load reviews data' });
  }
});

// Default route
app.get('/', (req, res) => {
  res.send('🎬 Movie Review API is running successfully!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
