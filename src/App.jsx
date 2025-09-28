import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetail from './pages/MovieDetail';
import { movies } from './data/movies';

function App() {
  const [search, setSearch] = useState('');

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home search={search} setSearch={setSearch} movies={filteredMovies} />
        }
      />
      <Route path="/movie/:id" element={<MovieDetail />} />
    </Routes>
  );
}

export default App;