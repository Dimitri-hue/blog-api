const { getDb } = require('../config/database');

class ArticleModel {
    // Créer un article
    static async create(articleData) {
        const db = getDb();
        const { titre, contenu, auteur, categorie, tags } = articleData;
        const date = new Date().toISOString().split('T')[0];
        
        const result = await db.run(
            `INSERT INTO articles (titre, contenu, auteur, date, categorie, tags)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [titre, contenu, auteur, date, categorie, JSON.stringify(tags)]
        );
        
        return { id: result.lastID, ...articleData, date };
    }

    // Récupérer tous les articles avec filtres
    static async findAll(filters = {}) {
        const db = getDb();
        let query = 'SELECT * FROM articles';
        const params = [];
        const conditions = [];

        if (filters.categorie) {
            conditions.push('categorie = ?');
            params.push(filters.categorie);
        }
        if (filters.auteur) {
            conditions.push('auteur = ?');
            params.push(filters.auteur);
        }
        if (filters.date) {
            conditions.push('date = ?');
            params.push(filters.date);
        }

        if (conditions.length > 0) {
            query += ' WHERE ' + conditions.join(' AND ');
        }

        query += ' ORDER BY date DESC';
        
        const articles = await db.all(query, params);
        
        return articles.map(article => ({
            ...article,
            tags: JSON.parse(article.tags)
        }));
    }

    // Récupérer un article par ID
    static async findById(id) {
        const db = getDb();
        const article = await db.get(
            'SELECT * FROM articles WHERE id = ?',
            [id]
        );
        
        if (article) {
            article.tags = JSON.parse(article.tags);
        }
        return article;
    }

    // Mettre à jour un article
    static async update(id, updateData) {
        const db = getDb();
        const updates = [];
        const params = [];

        const allowedFields = ['titre', 'contenu', 'categorie', 'tags'];
        
        for (const [key, value] of Object.entries(updateData)) {
            if (allowedFields.includes(key)) {
                updates.push(`${key} = ?`);
                if (key === 'tags') {
                    params.push(JSON.stringify(value));
                } else {
                    params.push(value);
                }
            }
        }

        if (updates.length === 0) return null;

        updates.push('updated_at = CURRENT_TIMESTAMP');
        params.push(id);

        await db.run(
            `UPDATE articles SET ${updates.join(', ')} WHERE id = ?`,
            params
        );

        return this.findById(id);
    }

    // Supprimer un article
    static async delete(id) {
        const db = getDb();
        const result = await db.run(
            'DELETE FROM articles WHERE id = ?',
            [id]
        );
        return result.changes > 0;
    }

    // Rechercher par titre ou contenu
    static async search(query) {
        const db = getDb();
        const searchTerm = `%${query}%`;
        
        const articles = await db.all(
            `SELECT * FROM articles 
             WHERE titre LIKE ? OR contenu LIKE ?
             ORDER BY date DESC`,
            [searchTerm, searchTerm]
        );
        
        return articles.map(article => ({
            ...article,
            tags: JSON.parse(article.tags)
        }));
    }
}

module.exports = ArticleModel;