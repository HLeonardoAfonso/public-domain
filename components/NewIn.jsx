"use client";
import { useState, useEffect } from "react";
import MovieCardLink from "./UI/MovieCardLink";

const NewIn = () => {
  const year = 1922;
  const [yearMovies, setYearMovies] = useState([]);

  useEffect(() => {
    fetch(`/api/year/${year}`)
      .then((r) => r.json())
      .then(setYearMovies)
      .catch(console.error);
  }, []);

  return (
    <section className="py-4 px-1">

      {/* Art Deco section header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1 bg-pd-amber-dk" />

        <div className="flex flex-col items-center gap-0.5">
          {/* top ornament row */}
          <div className="flex items-center gap-2">
            <svg width="10" height="10" viewBox="0 0 10 10">
              <polygon points="5,0 10,10 0,10" fill="#7a4e2d"/>
            </svg>
            <div className="h-px w-8 bg-pd-amber" />
            <svg width="10" height="10" viewBox="0 0 10 10">
              <polygon points="5,0 10,10 0,10" fill="#7a4e2d"/>
            </svg>
          </div>

          <h2 className="font-playfair text-pd-gold text-xl sm:text-2xl tracking-wide leading-none whitespace-nowrap px-2">
            New in Public Domain
          </h2>

          {/* sub label */}
          <span className="font-josefin text-[8px] tracking-[0.45em] uppercase text-pd-amber">
            Class of {year}
          </span>

          {/* bottom ornament row */}
          <div className="flex items-center gap-2">
            <svg width="10" height="10" viewBox="0 0 10 10">
              <polygon points="5,10 10,0 0,0" fill="#7a4e2d"/>
            </svg>
            <div className="h-px w-8 bg-pd-amber" />
            <svg width="10" height="10" viewBox="0 0 10 10">
              <polygon points="5,10 10,0 0,0" fill="#7a4e2d"/>
            </svg>
          </div>
        </div>

        <div className="h-px flex-1 bg-pd-amber-dk" />
      </div>

      <MovieCardLink data={yearMovies} />
    </section>
  );
};

export default NewIn;