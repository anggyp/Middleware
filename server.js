require('dotenv').config();
const express = require('express');

const authRoutes = require('./src/routes/auth.routes');
const articleRoutes = require('./src/routes/article.routes');

const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/articles', articleRoutes);

app.listen(4000, () => {
    console.log('Server running on port 4000');
});