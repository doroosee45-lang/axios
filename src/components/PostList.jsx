import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './PostList.css';

const PostList = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState();

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/posts')
            .then(response => {
                setPosts(response.data.slice(0, 10));
                setLoading(false);
            })
            .catch(() => {
                setError('Une erreur est survenue');
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Chargement des articles...</p>
            </div>
        );
    }

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    return (
        <div className="post-list">
            <h1>Listes des articles</h1>
            {posts.map(post => (
                <div key={post.id} className="post-card">
                    <h2>{post.title}</h2>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>
    );
};

export default PostList;
