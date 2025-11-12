# Movie Review API – Kalvium Deployment Task

## 🎬 Overview
This API allows adding and retrieving movie reviews with validation, CORS support, and JSON file persistence.

## 🚀 Run Locally
```bash
git clone https://github.com/[yourusername]/movie-review-api.git
cd movie-review-api
npm install
npm start
```
Then open http://localhost:3000 in browser.

## 🌐 Deployed URL
https://movie-review-api-yourname.onrender.com

## 📚 API Endpoints
### 1. Add Review (POST)
`POST /api/reviews`
Body:
```json
{
  "title": "Inception",
  "reviewer": "John Doe",
  "rating": 5,
  "comment": "Mind-blowing visuals and concept!"
}
```

### 2. Get Reviews (GET)
`GET /api/reviews`

## 🧪 Testing
Use Postman or any REST client.

## 🧱 Technologies
- Node.js
- Express.js
- Render (Deployment)
- JSON for storage

## ⚙️ Challenges
- Configuring CORS for frontend requests.
- Handling JSON file read/write errors.
- Managing Render free-tier deployment delay.
# movie-review-api
