const TalkieBadge = () => (
  <div className="
    absolute top-[7px] right-[7px] z-20
    flex items-center gap-1 px-1.5 py-[2px]
    border border-pd-green-dk bg-pd-black/80
  ">
    <svg width="10" height="10" viewBox="0 0 11 11" fill="none">
      <polygon
        points="1,3.5 1,7.5 3.5,7.5 6.5,10 6.5,1 3.5,3.5"
        stroke="#7ab87a" strokeWidth="0.8" strokeLinejoin="round"
      />
      <path d="M7.8 3.5 Q9.5 5.5 7.8 7.5" stroke="#7ab87a" strokeWidth="0.9" strokeLinecap="round" fill="none"/>
      <path d="M9.2 2   Q11.5 5.5 9.2 9"   stroke="#7ab87a" strokeWidth="0.8" strokeLinecap="round" fill="none"/>
    </svg>
    <span className="font-josefin text-[8px] tracking-[0.22em] uppercase text-pd-green leading-none">
      Talkie
    </span>
  </div>
);
 
export default TalkieBadge;