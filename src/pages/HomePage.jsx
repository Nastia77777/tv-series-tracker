import { useState } from "react";
import { Link } from "react-router-dom";
import { searchShows } from "../services/tvmazeApi";

export const HomePage = ()=> {
    const [query, setQuery] = useState('');
    const [shows, setShows] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSearch = async (e) =>{
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setError(null);
        try {
            const results = await searchShows(query);
            setShows(results);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
    <div>
      <div className="hero-section">
        <h1 className="hero-title">Find your next favorite series</h1>
        <p className="hero-subtitle">Millions of TV series, actors, and episodes at your disposal.</p>
      </div>

      <form onSubmit={handleSearch} className="search-form">
        <input 
          type="text" 
          value={query} 
          onChange={(e) => setQuery(e.target.value)} 
          placeholder="Enter the name of the series ..."
        />
        <button type="submit">Шукати</button>
        </form>

            {loading && <p>Loading...</p>}
            {error && <p style={{color: 'red'}}>Error: {error} </p>}

            {!loading && !error && shows.length ===0 && query && (
                <p>No results found for "{query}"</p>
            )}

            <div className="grid-container">
        {shows.map(show => (
          <div key={show.id} className="card">
            {show.image ? (
              <img src={show.image.medium} alt={show.name} />
            ) : (
              <div style={{ height: '300px', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Немає фото</div>
            )}
            <div className="card-content">
              <h3 className="card-title">{show.name}</h3>
              <Link to={`/show/${show.id}`} style={{ marginTop: 'auto', display: 'inline-block', padding: '0.5rem', backgroundColor: '#e0e7ff', color: '#2563eb', borderRadius: '6px', textAlign: 'center' }}>
                Детальніше
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};