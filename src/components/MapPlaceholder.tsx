export default function MapPlaceholder() {
    return (
        <div className="glass" style={{
            height: '250px',
            width: '100%',
            marginBottom: '2rem',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            {/* Abstract map-like background */}
            <div className="map-bg-pulse" style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'radial-gradient(circle at 30% 30%, rgba(46, 213, 115, 0.2), transparent 40%), radial-gradient(circle at 70% 70%, rgba(255, 71, 87, 0.2), transparent 40%)',
                opacity: 0.6,
                zIndex: 0,
                animation: 'pulse 4s ease-in-out infinite'
            }}></div>

            {/* Grid lines simulating abstract streets */}
            <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
                zIndex: 0
            }}></div>

            <div style={{ zIndex: 1, textAlign: 'center' }}>
                <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>📍 Bengaluru Map View</p>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Showing top spots in Indiranagar, Koramangala, etc.</p>
            </div>
        </div>
    );
}
