const ArticleModel = require('../models/articleModel');

const articleController = {
    // Créer un article
    async create(req, res) {
        try {
            const article = await ArticleModel.create(req.body);
            res.status(201).json({
                message: 'Article créé avec succès',
                article: article
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Erreur serveur' });
        }
    },

    // Récupérer tous les articles (avec filtres)
    async getAll(req, res) {
        try {
            const { categorie, auteur, date } = req.query;
            const filters = { categorie, auteur, date };
            
            Object.keys(filters).forEach(key => 
                filters[key] === undefined && delete filters[key]
            );
            
            const articles = await ArticleModel.findAll(filters);
            res.status(200).json(articles);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Erreur serveur' });
        }
    },

    // Récupérer un article par ID
    async getById(req, res) {
        try {
            const { id } = req.params;
            const article = await ArticleModel.findById(parseInt(id));
            
            if (!article) {
                return res.status(404).json({ error: 'Article non trouvé' });
            }
            
            res.status(200).json(article);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Erreur serveur' });
        }
    },

    // Mettre à jour un article
    async update(req, res) {
        try {
            const { id } = req.params;
            
            const existingArticle = await ArticleModel.findById(parseInt(id));
            if (!existingArticle) {
                return res.status(404).json({ error: 'Article non trouvé' });
            }
            
            const updatedArticle = await ArticleModel.update(parseInt(id), req.body);
            res.status(200).json({
                message: 'Article mis à jour avec succès',
                article: updatedArticle
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Erreur serveur' });
        }
    },

    // Supprimer un article
    async delete(req, res) {
        try {
            const { id } = req.params;
            const deleted = await ArticleModel.delete(parseInt(id));
            
            if (!deleted) {
                return res.status(404).json({ error: 'Article non trouvé' });
            }
            
            res.status(200).json({ message: 'Article supprimé avec succès' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Erreur serveur' });
        }
    },

    // Rechercher des articles
    async search(req, res) {
        try {
            const { query } = req.query;
            
            if (!query || query.trim() === '') {
                return res.status(400).json({ 
                    error: 'Le paramètre query est requis' 
                });
            }
            
            const articles = await ArticleModel.search(query);
            res.status(200).json(articles);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Erreur serveur' });
        }
    }
};

module.exports = articleController;