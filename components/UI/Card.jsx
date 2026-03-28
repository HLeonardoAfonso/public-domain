import SilentBadge from "./SilentBadge";
import TalkieBadge from "./TalkieBadge";

// All four corner flourishes as a single absolutely-positioned SVG
const CornerFlourishSVG = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none z-10"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
  >
    <polyline points="4,13  4,4  13,4"  fill="none" stroke="#d4a017" strokeWidth="0.9"/>
    <polyline points="87,4  96,4  96,13" fill="none" stroke="#d4a017" strokeWidth="0.9"/>
    <polyline points="4,87  4,96  13,96" fill="none" stroke="#d4a017" strokeWidth="0.9"/>
    <polyline points="96,87 96,96 87,96" fill="none" stroke="#d4a017" strokeWidth="0.9"/>
  </svg>
);

const MovieCard = ({ movie, onCardClick }) => {
  return (
    <div
      onClick={() => onCardClick(movie)}
      className="
        relative cursor-pointer group
        border border-pd-amber-dk bg-pd-brown
        transition-all duration-300
        hover:border-pd-gold hover:-translate-y-0.5
        hover:animate-flicker
        animate-fade-in
      "
    >
      <CornerFlourishSVG />

      {/* Poster — 2:3 silent film ratio */}
      <div className="relative aspect-[2/3] overflow-hidden bg-[#1a120a]">
        <img
          src={movie.poster}
          alt={movie.title}
          className="
            w-full h-full object-cover
            sepia-[0.35] brightness-[0.88]
            transition-all duration-500
            group-hover:sepia-0 group-hover:brightness-100
          "
        />

        {/* Subtle grain on poster */}
        <div className="
          absolute inset-0 pointer-events-none
          opacity-[0.06] mix-blend-overlay
          bg-[url('/grain.png')]
        " />

        {/* Bottom fade into info strip */}
        <div className="
          absolute bottom-0 left-0 right-0 h-7
          bg-gradient-to-t from-pd-brown to-transparent
          pointer-events-none
        " />

        {/* Sound badge — top right of poster */}
        {movie.silent ? <SilentBadge /> : <TalkieBadge />}
      </div>

      {/* Info strip */}
      <div className="px-2.5 pt-2 pb-2.5 border-t border-pd-amber-dk">
        <h2 className="
          font-playfair text-pd-sepia leading-snug
          text-[12px] sm:text-sm w-full truncate
          group-hover:text-pd-gold transition-colors duration-300
        ">
          {movie.title}
        </h2>

        <p className="font-josefin text-[9px] tracking-widest text-pd-muted uppercase mt-1">
          {movie.year}&nbsp;&nbsp;·&nbsp;&nbsp;{movie.minutes}&thinsp;min
        </p>

        {movie.genre && (
          <span className="
            inline-block mt-1.5
            font-josefin text-[7px] tracking-[0.18em] uppercase
            text-pd-amber border border-pd-amber-dk
            px-1.5 py-[1px]
          ">
            {movie.genre}
          </span>
        )}
      </div>
    </div>
  );
};

export default MovieCard;