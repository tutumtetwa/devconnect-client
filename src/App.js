import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
    const [posts, setPosts] = useState([]);
    const [form, setForm] = useState({ name: '', message: '' });
    const [loading, setLoading] = useState(true);
    const [posting, setPosting] = useState(false);
    const [error, setError] = useState(null);

    // Load posts when component mounts
    useEffect(() => {
        axios
            .get(`${process.env.REACT_APP_API_BASE}/posts`)
            .then(res => setPosts(res.data))
            .catch(err => {
                console.error("Error fetching posts:", err);
                setError("Couldn't load posts. Is the server running?");
            })
            .finally(() => setLoading(false));
    }, []);

    const submitPost = async () => {
    if (!form.name.trim() || !form.message.trim()) return;

    setPosting(true);
    setError(null);
    try {
        const res = await axios.post(`${process.env.REACT_APP_API_BASE}/posts`, form);
        setPosts(prev => [...prev, res.data]); // Optimistic update
        setForm({ name: '', message: '' });
    } catch (err) {
        console.error("Error submitting post:", err);
        setError("Couldn't send your post. Try again.");
    } finally {
        setPosting(false);
    }
    };

    return (
        <div style={{ padding: 20, fontFamily: 'Arial' }}>
            <h1>DevConnect 🌐</h1>
            <input
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Name"
                style={{ display: 'block', margin: '8px 0', padding: 8 }}
            />
            <input
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="Message"
                onKeyDown={e => e.key === 'Enter' && submitPost()}
                style={{ display: 'block', margin: '8px 0', padding: 8 }}
            />
            <button onClick={submitPost} disabled={posting} style={{ padding: '8px 16px' }}>
                {posting ? 'Posting…' : 'Post'}
            </button>

            {error && <p role="alert" style={{ color: '#b00020' }}>{error}</p>}
            {loading && <p>Loading posts…</p>}
            {!loading && !error && posts.length === 0 && <p>No posts yet. Be the first!</p>}

            <ul style={{ marginTop: 20 }}>
                {posts.map((p, i) => (
                    <li key={p._id || i}><b>{p.name}</b>: {p.message}</li>
                ))}
            </ul>
        </div>
    );
}

export default App;
