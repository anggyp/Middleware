const articleService = require('../services/article.service');

exports.getAll = (req, res) => {
    res.json(articleService.getAll());
};

exports.create = (req, res) => {
    const article = articleService.create({
        title: req.body.title,
        content: req.body.content,
        authorId: req.user.id
    });
    res.json(article);
};

exports.delete = (req, res) => {
    articleService.remove(req.article);
    res.json({ message: 'Deleted' });
};