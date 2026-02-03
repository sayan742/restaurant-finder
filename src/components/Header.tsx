import Link from 'next/link';

export default function Header() {
    return (
        <nav className="glass" style={{ margin: '1rem 0', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="logo" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                <span className="text-gradient">Crave</span>Finder
            </div>
            <div>
                {/* Placeholder for future nav items */}
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--glass-border)' }}></div>
            </div>
        </nav>
    );
}
