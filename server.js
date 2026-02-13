const express = require('express');
const cors = require('cors');
const newsData = require('./data');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const getSortedNews = () => {
    return [...newsData].sort((a, b) => new Date(b.date) - new Date(a.date));
};

app.get('/recent', (req, res) => {
    const sortedNews = getSortedNews();
    const recentNews = sortedNews.slice(0, 7);
    res.json(recentNews);
});

app.get('/random', (req, res) => {
    const randomIndex = Math.floor(Math.random() * newsData.length);
    const randomArticle = newsData[randomIndex];
    res.json(randomArticle);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
