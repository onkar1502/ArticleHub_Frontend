import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMyArticles = async () => {
        try {
            const res = await api.get('/articles/user/my-articles');
            setArticles(res.data);
        } catch (err) {
            console.error('Error fetching my articles:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyArticles();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this article?')) {
            try {
                await api.delete(`/articles/${id}`);
                setArticles(articles.filter(a => a.id !== id));
            } catch (err) {
                alert('Delete failed');
            }
        }
    };

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <h2 style={{ fontSize: '32px', fontWeight: '800' }}>My Dashboard</h2>
                <Link to="/create" className="btn-primary" style={{ padding: '10px 24px' }}>+ New Article</Link>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '100px' }}>Loading your articles...</div>
            ) : (
                <div className="card" style={{ padding: '0' }}>
                    {articles.length > 0 ? (
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ background: '#f8fafc', textAlign: 'left' }}>
                                    <th style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)' }}>Title</th>
                                    <th style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)' }}>Category</th>
                                    <th style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)' }}>Date</th>
                                    <th style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)', textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {articles.map((article) => (
                                    <tr key={article.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                        <td style={{ padding: '16px 24px' }}>
                                            <Link to={`/article/${article.id}`} style={{ fontWeight: '600' }}>{article.title}</Link>
                                        </td>
                                        <td style={{ padding: '16px 24px' }}>{article.category}</td>
                                        <td style={{ padding: '16px 24px' }}>{new Date(article.createdAt).toLocaleDateString()}</td>
                                        <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                                            <Link to={`/edit/${article.id}`} style={{ marginRight: '15px', color: 'var(--primary-color)', fontSize: '14px' }}>Edit</Link>
                                            <button onClick={() => handleDelete(article.id)} style={{ background: 'none', color: '#ef4444', fontSize: '14px' }}>Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div style={{ padding: '60px', textAlign: 'center', color: '#64748b' }}>
                            You haven't written any articles yet.
                            <br />
                            <Link to="/create" style={{ color: 'var(--primary-color)', fontWeight: '600', marginTop: '10px', display: 'inline-block' }}>Start Writing</Link>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
