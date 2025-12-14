const jwt = require('jsonwebtoken');
const articleService = require('../services/article.service');

exports.authenticate = (req, res, next) => {
    const auth = req.headers.authorization;
    if (!auth) return res.status(401).json({ message: 'Login required' });

    const token = auth.split(' ')[1];
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch {
        res.status(401).json({ message: 'Invalid token' });
    }
};

exports.authorizeArticle = (req, res, next) => {
    const article = articleService.findById(req.params.id);
    if (!article) return res.status(404).json({ message: 'Not found' });

    if (
        req.user.role === 'admin' ||
        article.authorId === req.user.id
    ) {
        req.article = article;
        return next();
    }

    res.status(403).json({ message: 'Forbidden' });
};