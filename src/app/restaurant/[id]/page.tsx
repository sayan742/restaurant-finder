import Link from 'next/link';
import { mockRestaurants } from '@/data/mockData';
import Header from '@/components/Header';
import { use } from 'react';

interface Props {
    params: Promise<{ id: string }>;
}

export default function RestaurantPage(props: Props) {
    const params = use(props.params);
    const restaurant = mockRestaurants.find(r => r.id === params.id);

    if (!restaurant) {
        return (
            <main className="container">
                <Header />
                <div style={{ padding: '4rem 0', textAlign: 'center' }}>
                    <h1>Restaurant Not Found</h1>
                    <Link href="/" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
                        Go back home
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="container" style={{ paddingBottom: '4rem' }}>
            <Header />

            {/* Hero Section */}
            <div className="glass animate-fade-in" style={{ padding: '0', overflow: 'hidden', marginBottom: '2rem', position: 'relative' }}>
                <div style={{ height: '300px', width: '100%', position: 'relative' }}>
                    <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, #1e272e, transparent)'
                    }}></div>
                    <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem' }}>
                        <h1 className="text-gradient" style={{ fontSize: '3rem', margin: 0 }}>{restaurant.name}</h1>
                        <p style={{ fontSize: '1.2rem', color: '#fff', opacity: 0.9 }}>
                            {restaurant.cuisine.join(', ')} • {restaurant.rating} ★
                        </p>
                        <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.8)', maxWidth: '800px', marginTop: '1rem', lineHeight: '1.5' }}>
                            {restaurant.description}
                        </p>
                    </div>
                </div>
            </div>

            <Link href="/" style={{
                display: 'inline-block',
                marginBottom: '2rem',
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                fontSize: '0.9rem'
            }}>
                ← Back to Search
            </Link>

            {/* Reviews Section */}
            <section className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                    Reviews ({restaurant.reviews.length})
                </h2>

                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    {restaurant.reviews.map((review) => (
                        <div key={review.id} className="glass" style={{ padding: '1.5rem', transform: review.highlight ? 'scale(1.01)' : 'none', border: review.highlight ? '1px solid var(--primary)' : '1px solid var(--glass-border)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{review.user}</span>
                                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{review.date}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                                <span style={{ color: '#2ed573', fontWeight: 'bold', marginRight: '0.5rem' }}>
                                    {review.rating} ★
                                </span>
                                {review.highlight && (
                                    <span style={{ fontSize: '0.8rem', background: 'rgba(255, 71, 87, 0.2)', color: '#ff4757', padding: '0.1rem 0.5rem', borderRadius: '4px' }}>
                                        Top Review
                                    </span>
                                )}
                            </div>
                            <p style={{ lineHeight: '1.6', color: 'var(--text-primary)' }}>
                                "{review.text}"
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
