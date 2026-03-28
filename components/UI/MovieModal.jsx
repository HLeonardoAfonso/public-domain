// ── Ornamental divider ────────────────────────────────────────────────────────
const DecoDivider = () => (
  <div className="flex items-center gap-2 my-3">
    <div className="flex-1 h-px bg-pd-amber-dk" />
    <svg width="16" height="8" viewBox="0 0 16 8">
      <polygon points="8,1 15,7 1,7" fill="none" stroke="#7a4e2d" strokeWidth="0.8"/>
    </svg>
    <div className="flex-1 h-px bg-pd-amber-dk" />
  </div>
);

// ── Close button ──────────────────────────────────────────────────────────────
const CloseButton = ({ onClick }) => (
  <button
    onClick={onClick}
    className="
      flex items-center gap-1.5
      border border-pd-amber px-3 py-1.5
      font-josefin text-[9px] tracking-[0.3em] uppercase
      text-pd-amber
      hover:bg-pd-amber hover:text-pd-black
      transition-colors duration-200
    "
  >
    <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
      <line x1="1" y1="1" x2="8" y2="8" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
      <line x1="8" y1="1" x2="1" y2="8" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
    </svg>
    Close
  </button>
);

// ── Modal ─────────────────────────────────────────────────────────────────────
const MovieModal = ({ isOpen, movie, onClose }) => {
  if (!isOpen || !movie) return null;

  return (
    <div
      className="fixed inset-0 bg-pd-black/90 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      {/* Vignette ring */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.6) 100%)' }}
      />

      <div
        className="
          relative bg-pd-brown border border-pd-amber
          w-full max-w-2xl
          animate-modal-in
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* Corner flourishes */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline points="4,12  4,4  12,4"  fill="none" stroke="#d4a017" strokeWidth="0.6"/>
          <polyline points="88,4  96,4  96,12" fill="none" stroke="#d4a017" strokeWidth="0.6"/>
          <polyline points="4,88  4,96  12,96" fill="none" stroke="#d4a017" strokeWidth="0.6"/>
          <polyline points="96,88 96,96 88,96" fill="none" stroke="#d4a017" strokeWidth="0.6"/>
        </svg>

        {/* Header */}
        <div className="flex justify-between items-start px-5 pt-5 pb-3">
          <div>
            {/* Title card label */}
            <p className="font-josefin text-[9px] tracking-[0.4em] uppercase text-pd-amber mb-1">
              Now Screening
            </p>
            <h2 className="font-playfair text-pd-gold text-xl leading-tight">
              {movie.title}
            </h2>
            <p className="font-josefin text-[10px] tracking-widest text-pd-muted uppercase mt-0.5">
              {movie.year}&nbsp;&nbsp;·&nbsp;&nbsp;{movie.minutes}&thinsp;min
              {movie.silent
                ? <span className="ml-2 text-pd-sepia">· Silent</span>
                : <span className="ml-2 text-pd-green">· Talkie</span>
              }
            </p>
          </div>
          <CloseButton onClick={onClose} />
        </div>

        <DecoDivider />

        {/* Player */}
        <div className="px-5 pb-5">
          <div className="aspect-video bg-pd-black border border-pd-amber-dk">
            <iframe
              src={movie.movie}
              className="w-full h-full"
              title={movie.title}
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;