const SilentBadge = () => (
  <div className="
    absolute top-[7px] right-[7px] z-20
    flex items-center gap-1 px-1.5 py-[2px]
    border border-pd-sepia bg-pd-black/80
  ">
    <svg width="10" height="10" viewBox="0 0 11 11" fill="none">
      <polygon
        points="1,3.5 1,7.5 3.5,7.5 6.5,10 6.5,1 3.5,3.5"
        stroke="#c8a96e" strokeWidth="0.8" strokeLinejoin="round"
      />
      <line x1="8.5" y1="3.5" x2="10.5" y2="5.5" stroke="#c8a96e" strokeWidth="0.9" strokeLinecap="round"/>
      <line x1="10.5" y1="3.5" x2="8.5"  y2="5.5" stroke="#c8a96e" strokeWidth="0.9" strokeLinecap="round"/>
    </svg>
    <span className="font-josefin text-[8px] tracking-[0.22em] uppercase text-pd-sepia leading-none">
      Silent
    </span>
  </div>
);

export default SilentBadge;