import Link from "next/link";

// ── Reuse the same corner SVG & badges from Card.jsx ─────────────────────────
const CornerFlourishSVG = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none z-10"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
  >
    <polyline points="4,12  4,4  12,4"  fill="none" stroke="#d4a017" strokeWidth="0.8"/>
    <polyline points="88,4  96,4  96,12" fill="none" stroke="#d4a017" strokeWidth="0.8"/>
    <polyline points="4,88  4,96  12,96" fill="none" stroke="#d4a017" strokeWidth="0.8"/>
    <polyline points="96,88 96,96 88,96" fill="none" stroke="#d4a017" strokeWidth="0.8"/>
  </svg>
);

const SilentBadge = () => (
  <div className="absolute top-2 right-2 z-20 flex items-center gap-1 px-1.5 py-0.5 border border-pd-sepia bg-pd-black/80">
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
      <polygon points="1,3.5 1,7.5 3.5,7.5 6.5,10 6.5,1 3.5,3.5" stroke="#c8a96e" strokeWidth="0.8" strokeLinejoin="round"/>
      <line x1="8.5" y1="2.5" x2="10.5" y2="4.5" stroke="#c8a96e" strokeWidth="0.9" strokeLinecap="round"/>
      <line x1="10.5" y1="2.5" x2="8.5"  y2="4.5" stroke="#c8a96e" strokeWidth="0.9" strokeLinecap="round"/>
    </svg>
    <span className="font-josefin text-[9px] tracking-widest uppercase text-pd-sepia leading-none">Silent</span>
  </div>
);

const TalkieBadge = () => (
  <div className="absolute top-2 right-2 z-20 flex items-center gap-1 px-1.5 py-0.5 border border-pd-green-dk bg-pd-black/80">
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
      <polygon points="1,3.5 1,7.5 3.5,7.5 6.5,10 6.5,1 3.5,3.5" stroke="#7ab87a" strokeWidth="0.8" strokeLinejoin="round"/>
      <path d="M7.8 3.5 Q9.5 5.5 7.8 7.5" stroke="#7ab87a" strokeWidth="0.9" strokeLinecap="round" fill="none"/>
      <path d="M9.2 2   Q11.5 5.5 9.2 9"   stroke="#7ab87a" strokeWidth="0.8" strokeLinecap="round" fill="none"/>
    </svg>
    <span className="font-josefin text-[9px] tracking-widest uppercase text-pd-green leading-none">Talkie</span>
  </div>
);

// ── Component ─────────────────────────────────────────────────────────────────
const MovieCardLink = ({ data }) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
      {data.map((movie) => (
        <Link
          href={`/movie/${movie.id}`}
          key={movie.id}
          className="relative cursor-pointer group border border-pd-amber-dk bg-pd-brown transition-all duration-300 hover:border-pd-gold hover:-translate-y-0.5 hover:animate-flicker animate-fade-in"
        >
          <CornerFlourishSVG />

          {/* Poster */}
          <div className="relative overflow-hidden">
            <img
              src={movie.poster}
              alt={movie.title}
              className="h-64 w-full object-cover sepia-[0.3] brightness-90 transition-all duration-500 group-hover:sepia-0 group-hover:brightness-100"
            />
            <div className="absolute inset-0 pointer-events-none bg-[url('/grain.png')] opacity-[0.08] mix-blend-overlay" />
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-pd-brown to-transparent" />
            {movie.silent ? <SilentBadge /> : <TalkieBadge />}
          </div>

          {/* Info */}
          <div className="px-2.5 pt-2 pb-3 border-t border-pd-amber-dk">
            <h2 className="font-playfair text-pd-sepia text-base max-w-[176px] truncate leading-snug group-hover:text-pd-gold transition-colors duration-300">
              {movie.title}
            </h2>
            <p className="font-josefin text-[10px] tracking-widest text-pd-muted uppercase mt-1">
              {movie.year}&nbsp;&nbsp;·&nbsp;&nbsp;{movie.minutes}&thinsp;min
            </p>
            {movie.genre && (
              <span className="inline-block mt-1.5 font-josefin text-[8px] tracking-[0.2em] uppercase text-pd-amber border border-pd-amber-dk px-1.5 py-0.5">
                {movie.genre}
              </span>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
};

export default MovieCardLink;