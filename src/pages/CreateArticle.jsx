import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import Tiptap from '../components/Editor';

const CATEGORY_IMAGES = {
    'Tech': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80',
    'AI': 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=900&q=80',
    'Backend': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&q=80',
    'Frontend': 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=900&q=80',
    'DevOps': 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=900&q=80',
};

const CreateArticle = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Tech');
    const [content, setContent] = useState('');
    const [tags, setTags] = useState('');
    const [coverImage, setCoverImage] = useState('');
    const [loading, setLoading] = useState(false);
    const [aiLoading, setAiLoading] = useState(false);
    const [showAIDropdown, setShowAIDropdown] = useState(false);

    // Auto-suggest a cover image based on category if none set
    const effectiveCover = coverImage || CATEGORY_IMAGES[category] || CATEGORY_IMAGES['Tech'];

    useEffect(() => {
        if (id) {
            const fetchArticle = async () => {
                const res = await api.get(`/articles/${id}`);
                setTitle(res.data.title);
                setCategory(res.data.category);
                setContent(res.data.content);
                setTags(res.data.tags);
                setCoverImage(res.data.coverImage || '');
            };
            fetchArticle();
        }
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Try to get a summary but don't block saving if AI fails
            let summary = '';
            try {
                const summaryRes = await api.post('/ai/summarize', { content });
                if (summaryRes.data.summary && !summaryRes.data.summary.startsWith('AI Error')) {
                    summary = summaryRes.data.summary;
                }
            } catch (_) {
                // AI summarize failed — that's fine, save without summary
            }

            const articleData = {
                title,
                category,
                content,
                tags,
                coverImage: effectiveCover,
                summary,
            };

            if (id) {
                await api.put(`/articles/${id}`, articleData);
            } else {
                await api.post('/articles', articleData);
            }
            navigate('/dashboard');
        } catch (err) {
            alert('Error saving article: ' + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    };

    const handleAIImprove = async (type) => {
        if (!content || content.length < 20) {
            alert('Please enter at least 20 characters to improve.');
            return;
        }
        setAiLoading(true);
        try {
            if (type === 'title') {
                const res = await api.post('/ai/suggest-title', { content });
                if (res.data.title && !res.data.title.startsWith('AI Error')) {
                    setTitle(res.data.title);
                } else {
                    alert('AI could not suggest a title at this time. Please try again shortly.');
                }
            } else {
                const res = await api.post('/ai/improve', { content, type });
                if (res.data.improved && !res.data.improved.startsWith('AI Error')) {
                    setContent(res.data.improved);
                } else {
                    alert('AI improvement is temporarily unavailable. Please try again shortly.');
                }
            }
        } catch (err) {
            alert('AI improvement failed. The service may be temporarily unavailable.');
        } finally {
            setAiLoading(false);
        }
    };

    const handleAISuggestTags = async () => {
        if (!content) return;
        setAiLoading(true);
        try {
            const res = await api.post('/ai/suggest-tags', { content });
            if (res.data.tags && !res.data.tags.startsWith('AI Error')) {
                setTags(res.data.tags);
            } else {
                alert('AI tag suggestion is temporarily unavailable. Please try again shortly.');
            }
        } catch (err) {
            alert('AI tag suggestion failed. The service may be temporarily unavailable.');
        } finally {
            setAiLoading(false);
        }
    };

    return (
        <div className="container create-article-container">
            <div className="card create-article-card">
                <h2 className="create-article-title">{id ? 'Edit Article' : 'Create New Article'}</h2>

                <form onSubmit={handleSubmit}>
                    {/* Title */}
                    <div className="form-group">
                        <label className="form-label">Title</label>
                        <input
                            type="text"
                            className="form-input glass"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter a compelling title..."
                            required
                        />
                    </div>

                    {/* Cover Image Preview */}
                    <div className="form-group">
                        <label className="form-label">Cover Image</label>
                        <div className="cover-image-wrapper">
                            <img
                                src={effectiveCover}
                                alt="Cover preview"
                                className="cover-image-preview"
                                onError={(e) => { e.target.src = CATEGORY_IMAGES['Tech']; }}
                            />
                            <div className="cover-image-overlay">
                                <span>Preview</span>
                            </div>
                        </div>
                        <input
                            type="url"
                            className="form-input glass"
                            style={{ marginTop: '10px' }}
                            value={coverImage}
                            onChange={(e) => setCoverImage(e.target.value)}
                            placeholder="Paste image URL, or leave blank to use a category image automatically"
                        />
                    </div>

                    {/* Category & Tags */}
                    <div className="form-row">
                        <div className="form-col">
                            <label className="form-label">Category</label>
                            <select
                                className="form-input glass"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                <option value="Tech">Tech</option>
                                <option value="AI">AI</option>
                                <option value="Backend">Backend</option>
                                <option value="Frontend">Frontend</option>
                                <option value="DevOps">DevOps</option>
                            </select>
                        </div>
                        <div className="form-col">
                            <label className="form-label">Tags (comma-separated)</label>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <input
                                    type="text"
                                    className="form-input glass"
                                    style={{ flex: 1 }}
                                    value={tags}
                                    onChange={(e) => setTags(e.target.value)}
                                    placeholder="e.g. react, node, ai"
                                />
                                <button
                                    type="button"
                                    onClick={handleAISuggestTags}
                                    disabled={aiLoading}
                                    className="btn-ai-tags"
                                >
                                    AI Tags ✨
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="form-group">
                        <div className="content-label-row">
                            <label className="form-label">Content</label>
                            <div style={{ position: 'relative' }}>
                                <button
                                    type="button"
                                    className="btn-ai-improve"
                                    onClick={() => setShowAIDropdown(!showAIDropdown)}
                                >
                                    {aiLoading ? '✨ AI Processing...' : '✨ Improve with AI'}
                                </button>
                                {showAIDropdown && (
                                    <div className="ai-dropdown">
                                        <button type="button" className="ai-dropdown-item" onClick={() => { handleAIImprove('clearer'); setShowAIDropdown(false); }}>✍️ Rewrite Clearly</button>
                                        <button type="button" className="ai-dropdown-item" onClick={() => { handleAIImprove('grammar'); setShowAIDropdown(false); }}>✅ Fix Grammar</button>
                                        <button type="button" className="ai-dropdown-item" onClick={() => { handleAIImprove('concise'); setShowAIDropdown(false); }}>✂️ Make Concise</button>
                                        <button type="button" className="ai-dropdown-item" style={{ borderBottom: 'none' }} onClick={() => { handleAIImprove('title'); setShowAIDropdown(false); }}>💡 Suggest Title</button>
                                    </div>
                                )}
                            </div>
                        </div>
                        <Tiptap content={content} onChange={setContent} />
                    </div>

                    {/* Submit */}
                    <div className="form-actions">
                        <button type="submit" disabled={loading} className="btn-primary btn-publish">
                            {loading ? 'Saving...' : (id ? '💾 Update Article' : '🚀 Publish Article')}
                        </button>
                        <button type="button" onClick={() => navigate(-1)} className="btn-cancel">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateArticle;
