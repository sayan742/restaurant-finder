import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import MapPlaceholder from '@/components/MapPlaceholder';
import RestaurantList from '@/components/RestaurantList';

export default function Home() {
  return (
    <main className="container" style={{ paddingBottom: '4rem' }}>
      <Header />

      <section style={{ textAlign: 'center', margin: '3rem 0' }}>
        <h1 className="text-gradient animate-slide-up" style={{ fontSize: '3.5rem', margin: 0, fontWeight: 800, lineHeight: 1.2 }}>
          Find Your <br /> Next Craving
        </h1>
        <p className="animate-slide-up" style={{
          color: 'var(--text-secondary)',
          fontSize: '1.1rem',
          marginTop: '1rem',
          animationDelay: '0.2s'
        }}>
          Discover top-rated food spots in <strong>Bengaluru</strong>, curated by real reviews.
        </p>
      </section>

      <SearchBar />
      <MapPlaceholder />
      <RestaurantList />
    </main>
  );
}
