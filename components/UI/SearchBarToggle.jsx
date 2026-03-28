"use client";

// ── By-Title icon: open book ──────────────────────────────────────────────────
const BookIcon = ({ active }) => {
  const stroke = active ? "#f0d080" : "#7a4e2d";
  return (
    <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
      <path d="M1 1 C1 1 5 2.5 9 2.5 C13 2.5 17 1 17 1 L17 13 C17 13 13 11.5 9 11.5 C5 11.5 1 13 1 13 Z"
        stroke={stroke} strokeWidth="0.9" strokeLinejoin="round"/>
      <line x1="9" y1="2.5"  x2="9"   y2="11.5" stroke={stroke} strokeWidth="0.7"/>
      <line x1="3.5" y1="5"  x2="7.5" y2="4.2"  stroke={stroke} strokeWidth="0.6"/>
      <line x1="3.5" y1="7.5" x2="7.5" y2="6.8" stroke={stroke} strokeWidth="0.6"/>
      <line x1="10.5" y1="4.2" x2="14.5" y2="5" stroke={stroke} strokeWidth="0.6"/>
      <line x1="10.5" y1="6.8" x2="14.5" y2="7.5" stroke={stroke} strokeWidth="0.6"/>
    </svg>
  );
};

// ── By-Year icon: calendar ────────────────────────────────────────────────────
const CalendarIcon = ({ active }) => {
  const stroke = active ? "#f0d080" : "#7a4e2d";
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
      <rect x="1" y="1" width="12" height="14" stroke={stroke} strokeWidth="0.9"/>
      <line x1="1"  y1="5" x2="13" y2="5"  stroke={stroke} strokeWidth="0.7"/>
      <line x1="4"  y1="1" x2="4"  y2="3.5" stroke={stroke} strokeWidth="1.2"/>
      <line x1="10" y1="1" x2="10" y2="3.5" stroke={stroke} strokeWidth="1.2"/>
      <rect x="3.5" y="7.5" width="3" height="3" rx="0.3" stroke={stroke} strokeWidth="0.7"/>
    </svg>
  );
};

// ── Component ─────────────────────────────────────────────────────────────────
const SearchBarToggle = ({ searchTerm, onSearchChange, viewMode, setViewMode }) => {
  const isByYear = viewMode === "byYear";

  return (
    <div className="flex items-center gap-3 mb-6 w-full md:w-auto font-josefin">

      {/* Search input */}
      <div className="flex-1 flex items-center gap-2 border border-pd-amber bg-pd-black/80 px-3">
        {/* Ornament icon */}
        <span className="text-pd-amber text-sm select-none">✦</span>
        <input
          type="text"
          placeholder="Search the archives…"
          value={searchTerm}
          onChange={onSearchChange}
          className="
            bg-transparent border-none outline-none
            text-pd-sepia placeholder-pd-muted
            font-josefin text-xs tracking-widest
            py-2.5 w-full
            md:w-[460px]
          "
        />
      </div>

      {/* Toggle */}
      <div className="flex border border-pd-amber shrink-0">

        {/* By Title */}
        <button
          onClick={() => setViewMode("normal")}
          className={`
            flex flex-col items-center justify-center gap-1
            px-3.5 py-2 min-w-[68px]
            transition-colors duration-200
            ${!isByYear
              ? "bg-pd-amber"
              : "bg-transparent hover:bg-pd-amber-dk/40"}
          `}
        >
          <BookIcon active={!isByYear} />
          <span className={`
            font-josefin text-[9px] tracking-[0.28em] uppercase leading-none whitespace-nowrap
            ${!isByYear ? "text-pd-gold-lt" : "text-pd-amber"}
          `}>
            By Title
          </span>
        </button>

        {/* Divider */}
        <div className="w-px bg-pd-amber self-stretch" />

        {/* By Year */}
        <button
          onClick={() => setViewMode("byYear")}
          className={`
            flex flex-col items-center justify-center gap-1
            px-3.5 py-2 min-w-[68px]
            transition-colors duration-200
            ${isByYear
              ? "bg-pd-amber"
              : "bg-transparent hover:bg-pd-amber-dk/40"}
          `}
        >
          <CalendarIcon active={isByYear} />
          <span className={`
            font-josefin text-[9px] tracking-[0.28em] uppercase leading-none whitespace-nowrap
            ${isByYear ? "text-pd-gold-lt" : "text-pd-amber"}
          `}>
            By Year
          </span>
        </button>

      </div>
    </div>
  );
};

export default SearchBarToggle;