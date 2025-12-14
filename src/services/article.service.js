const articles = require('../data/articles');

exports.getAll = () => articles;

exports.create = (data) => {
    const article = {
        id: Date.now().toString(),
        ...data
    };
    articles.push(article);
    return article;
};

exports.findById = (id) =>
    articles.find(article => article.id === id);

exports.remove = (article) => {
    const index = articles.indexOf(article);
    articles.splice(index, 1);
};