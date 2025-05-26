function getRecommendations() {
  return [
    { title: 'Neural Networks 101', confidence: 0.95 },
    { title: 'Intro to Graph Theory', confidence: 0.91 },
    { title: 'Machine Learning Basics', confidence: 0.89 }
  ];
}

module.exports = { getRecommendations };
