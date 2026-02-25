import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

const CATEGORY_IMAGES = {
    'Tech': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80',
    'AI': 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200&q=80',
    'Backend': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80',
    'Frontend': 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=1200&q=80',
    'DevOps': 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=1200&q=80',
};

const ArticleDetail = () => {
    const { id } = useParams();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                const res = await api.get(`/articles/${id}`);
                setArticle(res.data);
            } catch (err) {
                console.error('Error fetching article:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchArticle();
    }, [id]);

    if (loading) return (
        <div className="container" style={{ textAlign: 'center', padding: '100px' }}>
            <div className="loading-spinner"></div>
            <p style={{ marginTop: '20px', color: '#64748b' }}>Loading article...</p>
        </div>
    );
    if (!article) return <div className="container" style={{ textAlign: 'center', padding: '100px' }}>Article not found.</div>;

    const coverSrc = article.coverImage || CATEGORY_IMAGES[article.category] || CATEGORY_IMAGES['Tech'];

    return (
        <div className="article-detail-wrapper">
            {/* Hero Image */}
            <div className="article-hero">
                <img
                    src={coverSrc}
                    alt={article.title}
                    className="article-hero-image"
                    onError={(e) => { e.target.src = CATEGORY_IMAGES['Tech']; }}
                />
                <div className="article-hero-overlay">
                    <div className="container">
                        <span className="article-hero-category">{article.category}</span>
                        <h1 className="article-hero-title">{article.title}</h1>
                        <div className="article-hero-meta">
                            <div className="article-author-avatar">
                                {article.author?.username[0].toUpperCase()}
                            </div>
                            <div>
                                <div className="article-author-name">{article.author?.username}</div>
                                <div className="article-publish-date">{new Date(article.createdAt).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Article Body */}
            <div className="container article-detail-container">
                <article className="article-body card">
                    {/* Tags */}
                    {article.tags && (
                        <div className="article-tags-row">
                            {article.tags.split(',').map(tag => (
                                <span key={tag} className="tag-pill">#{tag.trim()}</span>
                            ))}
                        </div>
                    )}

                    {/* Summary */}
                    {article.summary && (
                        <div className="article-summary-box">
                            <strong>📋 Summary:</strong> {article.summary}
                        </div>
                    )}

                    {/* Content */}
                    <div
                        className="article-content"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                    />

                    {/* Footer */}
                    <div className="article-footer">
                        <Link to="/" className="btn-back">← Back to Home</Link>
                    </div>
                </article>
            </div>
        </div>
    );
};

export default ArticleDetail;
