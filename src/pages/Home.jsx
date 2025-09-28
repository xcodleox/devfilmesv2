import React from 'react';
import { Link } from 'react-router-dom';
import MovieList from '../components/MovieList';

export default function Home({ search, setSearch, movies }) {
  return (
    <div>
      <h1 style={{ textAlign: 'center', margin: '20px 0' }}>Dev Movies</h1>

      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Buscar filme..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '8px', width: '200px', borderRadius: '4px' }}
        />
      </div>

      <div className="movies-grid">
        {movies.map(movie => (
          <Link key={movie.id} to={`/movie/${movie.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <MovieList movies={[movie]} />
          </Link>
        ))}
      </div>
    </div>
  );
}