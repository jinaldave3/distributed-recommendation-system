const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 6060;

app.use(cors());

const mockRecommendations = {
  "AI": [
    { title: "Artificial Intelligence: A Modern Approach", confidence: 0.96 },
    { title: "Deep Learning", confidence: 0.94 },
    { title: "Hands-On Machine Learning", confidence: 0.92 }
  ],
  "Math": [
    { title: "How Not to Be Wrong", confidence: 0.91 },
    { title: "The Joy of x", confidence: 0.89 },
    { title: "Gödel, Escher, Bach", confidence: 0.88 }
  ],
  "Fiction": [
    { title: "1984", confidence: 0.95 },
    { title: "Brave New World", confidence: 0.93 },
    { title: "Fahrenheit 451", confidence: 0.90 }
  ],
  "Philosophy": [
    { title: "The Republic", confidence: 0.93 },
    { title: "Beyond Good and Evil", confidence: 0.91 },
    { title: "Meditations", confidence: 0.89 }
  ],
  "Data Science": [
    { title: "Data Science for Business", confidence: 0.94 },
    { title: "Storytelling with Data", confidence: 0.91 },
    { title: "Python for Data Analysis", confidence: 0.90 }
  ]
};

app.get('/predict', (req, res) => {
  const { category, book } = req.query;
  console.log("ML Model received:", { category, book });

  if (category) {
    return res.json(mockRecommendations[category] || []);
  }

  if (book) {
    const allBooks = Object.values(mockRecommendations).flat();
    const followUps = allBooks.filter(b => b.title !== book).slice(0, 3);
    return res.json(followUps);
  }

  res.json([]);
});

app.listen(PORT, () => {
  console.log(`ML model running on port ${PORT}`);
});
