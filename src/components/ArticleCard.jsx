import React from 'react';
import { Link } from 'react-router-dom';

const CATEGORY_IMAGES = {
    'Tech': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80',
    'AI': 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
    'Backend': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80',
    'Frontend': 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80',
    'DevOps': 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=600&q=80',
};

const ArticleCard = ({ article }) => {
    const coverSrc = article.coverImage || CATEGORY_IMAGES[article.category] || CATEGORY_IMAGES['Tech'];

    return (
        <div className="article-card">
            {/* Cover Image */}
            <Link to={`/article/${article.id}`} className="article-card-image-link">
                <img
                    src={coverSrc}
                    alt={article.title}
                    className="article-card-image"
                    onError={(e) => { e.target.src = CATEGORY_IMAGES['Tech']; }}
                />
                <span className="article-card-category-badge">{article.category}</span>
            </Link>

            {/* Card Body */}
            <div className="article-card-body">
                <div className="article-card-meta">
                    <span className="article-card-author">✍️ {article.author?.username}</span>
                    <span className="article-card-date">{new Date(article.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>

                <h3 className="article-card-title">
                    <Link to={`/article/${article.id}`}>{article.title}</Link>
                </h3>

                <p className="article-card-summary">
                    {article.summary || article.content.replace(/<[^>]*>?/gm, '').substring(0, 120) + '...'}
                </p>

                {article.tags && (
                    <div className="article-card-tags">
                        {article.tags.split(',').slice(0, 4).map((tag, index) => (
                            <span key={index} className="tag-pill">#{tag.trim()}</span>
                        ))}
                    </div>
                )}

                <Link to={`/article/${article.id}`} className="article-card-read-more">
                    Read More <span>→</span>
                </Link>
            </div>
        </div>
    );
};

export default ArticleCard;
