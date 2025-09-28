import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { movies } from '../data/movies';

export default function MovieDetail() {
  const { id } = useParams();
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) return <p>Filme não encontrado!</p>;

  return (
    <div style={{ padding: '20px' }}>
      <Link to="/">← Voltar</Link>
      <h1>{movie.title}</h1>
      <img src={movie.poster} alt={movie.title} style={{ maxWidth: '400px', borderRadius: '8px' }} />
      <p>Ano: {movie.year}</p>
    </div>
  );
}