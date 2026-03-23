function validateArticle(req, res, next) {
    const { titre, contenu, auteur, categorie, tags } = req.body;
    const errors = [];

    if (!titre || titre.trim() === '') {
        errors.push('Le titre est obligatoire');
    }
    if (!contenu || contenu.trim() === '') {
        errors.push('Le contenu est obligatoire');
    }
    if (!auteur || auteur.trim() === '') {
        errors.push('L\'auteur est obligatoire');
    }
    if (!categorie || categorie.trim() === '') {
        errors.push('La catégorie est obligatoire');
    }
    if (!tags || !Array.isArray(tags) || tags.length === 0) {
        errors.push('Les tags sont obligatoires et doivent être un tableau');
    }

    if (errors.length > 0) {
        return res.status(400).json({ 
            error: 'Validation échouée',
            details: errors 
        });
    }

    next();
}

function validateUpdate(req, res, next) {
    const allowedFields = ['titre', 'contenu', 'categorie', 'tags'];
    const updates = Object.keys(req.body);
    
    const isValid = updates.every(field => allowedFields.includes(field));
    
    if (!isValid) {
        return res.status(400).json({ 
            error: 'Champs invalides pour la mise à jour',
            allowed: allowedFields
        });
    }
    
    next();
}

module.exports = { validateArticle, validateUpdate };