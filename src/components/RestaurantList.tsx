import { mockRestaurants } from '../data/mockData';
import RestaurantCard from './RestaurantCard';

export default function RestaurantList() {
    return (
        <section>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Top Picks for You</h2>
                <span style={{ color: 'var(--text-secondary)' }}>{mockRestaurants.length} spots found</span>
            </div>

            <div className="grid-responsive">
                {mockRestaurants.map((restaurant) => (
                    <div key={restaurant.id} style={{ height: '100%' }}>
                        <RestaurantCard data={restaurant} />
                    </div>
                ))}
            </div>
        </section>
    );
}
