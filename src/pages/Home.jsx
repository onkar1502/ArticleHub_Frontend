import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ArticleCard from '../components/ArticleCard';

const Home = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');

    const fetchArticles = async () => {
        try {
            setLoading(true);
            const res = await api.get('/articles', {
                params: { search, category },
            });
            setArticles(res.data);
        } catch (err) {
            console.error('Error fetching articles:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchArticles();
    }, [category]);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchArticles();
    };

    return (
        <div className="container">
            <header style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h1 style={{ fontSize: '48px', fontWeight: '800', marginBottom: '16px' }}>
                    Discover the latest in <span style={{ color: 'var(--primary-color)' }}>Tech & AI</span>
                </h1>
                <p style={{ color: '#64748b', fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
                    Join the community of knowledge seekers and share your expertise with the world.
                </p>
            </header>

            <div style={{ display: 'flex', gap: '20px', marginBottom: '40px', flexWrap: 'wrap' }}>
                <form onSubmit={handleSearch} style={{ flex: 1, minWidth: '300px', display: 'flex', gap: '10px' }}>
                    <input
                        type="text"
                        className="glass"
                        placeholder="Search by title, content or tags..."
                        style={{ flex: 1, padding: '12px 20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <button type="submit" className="btn-primary" style={{ padding: '0 24px' }}>Search</button>
                </form>

                <select
                    className="glass"
                    style={{ padding: '12px 20px', borderRadius: '12px', border: '1px solid var(--border-color)', minWidth: '150px' }}
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="">All Categories</option>
                    <option value="Tech">Tech</option>
                    <option value="AI">AI</option>
                    <option value="Backend">Backend</option>
                    <option value="Frontend">Frontend</option>
                    <option value="DevOps">DevOps</option>
                </select>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '100px' }}>Loading articles...</div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '30px' }}>
                    {articles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                    {articles.length === 0 && (
                        <div style={{ gridColumn: '1/-1', textAlign: 'center', color: '#64748b', padding: '100px' }}>
                            No articles found matching your criteria.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Home;
