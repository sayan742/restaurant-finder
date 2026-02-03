'use client';

import { useState } from 'react';

export default function SearchBar() {
    const [query, setQuery] = useState('');

    return (
        <div className="animate-fade-in" style={{ margin: '2rem 0', position: 'relative', zIndex: 10 }}>
            <div className="glass flex-center" style={{
                padding: '0.5rem 1rem',
                background: 'rgba(255,255,255,0.1)',
                transition: 'all 0.3s ease',
                border: '1px solid rgba(255,255,255,0.2)'
            }}>
                <span style={{ fontSize: '1.2rem', marginRight: '0.5rem', animation: 'float 3s ease-in-out infinite' }}>🔍</span>
                <input
                    type="text"
                    placeholder="What are you craving? (e.g. Biryani, Masala Dosa)"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="search-input"
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-primary)',
                        fontSize: '1rem',
                        width: '100%',
                        outline: 'none',
                        padding: '0.5rem'
                    }}
                />
                {query && (
                    <button
                        onClick={() => setQuery('')}
                        style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
                    >
                        ✕
                    </button>
                )}
            </div>
        </div>
    );
}
