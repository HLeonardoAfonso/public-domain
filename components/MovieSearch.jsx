"use client";

import { useState, useEffect } from "react";
import MovieCard from "./UI/Card";
import MovieModal from "./UI/MovieModal";
import SearchBarToggle from "./UI/SearchBarToggle";

// ── Loading state ─────────────────────────────────────────────────────────────
const LoadingScreen = () => (
  <div className="flex flex-col items-center justify-center mt-24 gap-4">
    {/* Animated projector dots */}
    <svg width="48" height="32" viewBox="0 0 48 32" className="animate-pulse">
      <circle cx="8"  cy="16" r="5" fill="none" stroke="#7a4e2d" strokeWidth="1"/>
      <circle cx="24" cy="16" r="5" fill="none" stroke="#d4a017" strokeWidth="1"/>
      <circle cx="40" cy="16" r="5" fill="none" stroke="#7a4e2d" strokeWidth="1"/>
      <circle cx="8"  cy="16" r="2" fill="#3d2a14"/>
      <circle cx="24" cy="16" r="2" fill="#7a4e2d"/>
      <circle cx="40" cy="16" r="2" fill="#3d2a14"/>
    </svg>
    <p className="font-playfair text-pd-sepia text-lg italic">
      Preparing the reel…
    </p>
    <p className="font-josefin text-[10px] tracking-[0.35em] uppercase text-pd-muted">
      Please stand by
    </p>
  </div>
);

// ── Year heading — looks like a silent film title card ────────────────────────
const YearHeading = ({ year }) => (
  <div className="flex items-center gap-4 mt-10 mb-5 w-full">
    <div className="flex-1 h-px bg-pd-amber-dk" />
    <div className="border border-pd-amber px-5 py-1 flex flex-col items-center">
      <span className="font-josefin text-[8px] tracking-[0.45em] uppercase text-pd-amber leading-none mb-0.5">
        Anno
      </span>
      <span className="font-playfair text-pd-gold text-2xl leading-none">
        {year}
      </span>
    </div>
    <div className="flex-1 h-px bg-pd-amber-dk" />
  </div>
);

// ── Ornamental section divider ────────────────────────────────────────────────
const OrnamentsRow = () => (
  <div className="flex items-center justify-center gap-3 my-6">
    <div className="h-px w-16 bg-pd-amber-dk" />
    <svg width="24" height="12" viewBox="0 0 24 12">
      <polygon points="12,1 23,11 1,11" fill="none" stroke="#7a4e2d" strokeWidth="0.8"/>
      <circle cx="12" cy="6" r="2" fill="#7a4e2d"/>
    </svg>
    <div className="h-px w-16 bg-pd-amber-dk" />
  </div>
);

// ── Main component ────────────────────────────────────────────────────────────
const MovieSearch = () => {
  const [allMovies, setAllMovies]       = useState([]);
  const [searchTerm, setSearchTerm]     = useState("");
  const [loading, setLoading]           = useState(true);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [viewMode, setViewMode]         = useState("normal");
  const [searchResults, setSearchResults] = useState([]);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const response = await fetch("/1922.json");
      const data = await response.json();
      setAllMovies(data);
    } catch (error) {
      console.error("Failed to fetch movies:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMovies(); }, []);

  const filteredMovies = allMovies.filter((movie) => {
    const q = searchTerm.toLowerCase();
    return (
      movie.title.toLowerCase().includes(q) ||
      movie.year.toString().includes(q) ||
      ("silent".startsWith(q) && movie.silent)
    );
  });

  const groupByYear = (movies) =>
    movies.reduce((groups, movie) => {
      const y = movie.year;
      if (!groups[y]) groups[y] = [];
      groups[y].push(movie);
      return groups;
    }, {});

  const moviesByYear = groupByYear(filteredMovies);

  const handleCardClick   = (movie) => { setSelectedMovie(movie); setIsPlayerOpen(true); };
  const handleClosePlayer = ()      => { setSelectedMovie(null);  setIsPlayerOpen(false); };

  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    if (term) {
      const results = allMovies.filter((m) =>
        m.title.toLowerCase().includes(term.toLowerCase()) ||
        m.year.toString().includes(term)
      );
      setSearchResults(results);
      setViewMode("normal");
    } else {
      setSearchResults([]);
    }
  };

  return (
    <section className="px-4 pb-12 flex flex-col items-center font-josefin">

      <SearchBarToggle
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      {loading ? (
        <LoadingScreen />
      ) : viewMode === "byYear" ? (
        <div className="w-full flex flex-col items-start">
          {Object.keys(moviesByYear)
            .sort((a, b) => a - b)
            .map((year) => (
              <div key={year} className="w-full">
                <YearHeading year={year} />
                <div className="flex overflow-x-auto scroll-smooth scrollbar-hide gap-3 sm:gap-4 pb-2">
                  {moviesByYear[year].map((movie) => (
                    <div key={movie.id} className="flex-shrink-0">
                      <MovieCard movie={movie} onCardClick={handleCardClick} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          <OrnamentsRow />
        </div>
      ) : (
        <>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} onCardClick={handleCardClick} />
            ))}
          </div>
          {filteredMovies.length > 0 && <OrnamentsRow />}
        </>
      )}

      <MovieModal
        isOpen={isPlayerOpen}
        movie={selectedMovie}
        onClose={handleClosePlayer}
      />
    </section>
  );
};

export default MovieSearch;