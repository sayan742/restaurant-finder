import Link from 'next/link';
import { Restaurant } from '../data/mockData';

export default function RestaurantCard({ data }: { data: Restaurant }) {
    return (
        <Link href={`/restaurant/${data.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>
            <div className="glass hover-scale animate-slide-up" style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}>
                <div style={{ position: 'relative', height: '180px' }}>
                    <img
                        src={data.image}
                        alt={data.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    />
                    <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                        padding: '1rem',
                        paddingTop: '3rem'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                            <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>{data.name}</h3>
                            <span style={{
                                background: '#2ed573',
                                color: '#1e272e',
                                padding: '0.2rem 0.5rem',
                                borderRadius: '8px',
                                fontWeight: 'bold',
                                fontSize: '0.9rem'
                            }}>
                                {data.rating} ★
                            </span>
                        </div>
                    </div>
                </div>

                <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                        {data.cuisine.join(', ')} • {data.distance}
                    </p>

                    {/* Highlight Section */}
                    {data.relevantFoodItem && (
                        <div style={{
                            background: 'rgba(255, 71, 87, 0.15)',
                            border: '1px solid rgba(255, 71, 87, 0.3)',
                            borderRadius: '12px',
                            padding: '0.75rem',
                            marginBottom: '1rem'
                        }}>
                            <p style={{ fontSize: '0.85rem', color: '#ff6b6b', margin: 0, fontWeight: 'bold', marginBottom: '0.25rem' }}>
                                Relevant Match: {data.relevantFoodItem}
                            </p>
                            {data.reviews.find(r => r.highlight)?.text && (
                                <p style={{ fontSize: '0.85rem', fontStyle: 'italic', margin: 0, opacity: 0.9 }}>
                                    "{data.reviews.find(r => r.highlight)?.text}"
                                </p>
                            )}
                        </div>
                    )}

                    {/* Action Button */}
                    <button style={{
                        marginTop: 'auto',
                        width: '100%',
                        padding: '0.75rem',
                        border: 'none',
                        borderRadius: '12px',
                        background: 'var(--primary)',
                        color: 'white',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        transition: 'transform 0.2s',
                        boxShadow: '0 4px 12px rgba(255, 71, 87, 0.3)'
                    }}>
                        View Details
                    </button>
                </div>
            </div>
        </Link>
    );
}
