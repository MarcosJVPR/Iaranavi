/** Shared SVG patterns, gradients and symbols used across the site (film strip vignette, knit textures). */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
     <defs>
      <pattern id="kn" width="56" height="56" patternUnits="userSpaceOnUse">
       <rect width="56" height="56" fill="#141414"/>
       <path d="M0 28 L14 14 L28 28 L42 14 L56 28 M0 56 L14 42 L28 56 L42 42 L56 56" fill="none" stroke="#272623" strokeWidth="7"/>
       <path d="M0 26 L14 12 L28 26 L42 12 L56 26 M0 54 L14 40 L28 54 L42 40 L56 54" fill="none" stroke="#3a3833" strokeWidth="1.6"/>
       <path d="M7 3v8M21 3v8M35 3v8M49 3v8M7 31v8M21 31v8M35 31v8M49 31v8" stroke="#1d1c1a" strokeWidth="3"/>
      </pattern>
      <pattern id="kn2" width="20" height="20" patternUnits="userSpaceOnUse">
       <rect width="20" height="20" fill="#121212"/>
       <path d="M0 10 L5 5 L10 10 L15 5 L20 10 M0 20 L5 15 L10 20 L15 15 L20 20" fill="none" stroke="#2c2a27" strokeWidth="3"/>
       <path d="M0 9 L5 4 L10 9 L15 4 L20 9 M0 19 L5 14 L10 19 L15 14 L20 19" fill="none" stroke="#4a463f" strokeWidth=".7"/>
      </pattern>
      <radialGradient id="vg" cx="50%" cy="45%" r="70%"><stop offset="45%" stopColor="#000" stopOpacity="0"/><stop offset="100%" stopColor="#000" stopOpacity=".8"/></radialGradient>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b120e"/><stop offset="1" stopColor="#1d2f23"/></linearGradient>
      <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EFE9DA" stopOpacity="0"/><stop offset="1" stopColor="#EFE9DA" stopOpacity=".18"/></linearGradient>
      <g id="sweater">
       <path d="M150 70 Q200 58 250 70 L320 100 L360 250 L322 262 L300 160 L300 360 L100 360 L100 160 L78 262 L40 250 L80 100 Z" fill="url(#kn2)"/>
       <path d="M120 82 L200 150 L280 82" fill="none" stroke="#3b3934" strokeWidth="2"/>
       <path d="M140 76 L200 128 L260 76" fill="none" stroke="#3b3934" strokeWidth="1.4"/>
       <path d="M168 66 Q200 56 232 66 L232 86 Q200 96 168 86 Z" fill="#1b1a18" stroke="#3a3731"/>
       <path d="M171 86 Q200 94 229 86" stroke="#BF1932" strokeWidth="1.6" fill="none"/>
       <circle cx="200" cy="104" r="4.5" fill="#C9A24A"/>
       <path d="M150 70 Q200 58 250 70 L320 100 L360 250 L322 262 L300 160 L300 360 L100 360 L100 160 L78 262 L40 250 L80 100 Z" fill="url(#vg)" opacity=".55"/>
      </g>
      <g id="leaf"><path d="M0 0 C30 -40 80 -50 120 -30 C80 -10 40 10 0 0 Z"/><path d="M0 0 C40 -14 80 -24 120 -30" stroke="#000" strokeOpacity=".25" fill="none"/></g>
      <g id="jungle">
       <rect width="400" height="800" fill="url(#sky)"/>
       <g fill="#16261c"><use href="#leaf" transform="translate(-20 300) rotate(-30) scale(2)"/><use href="#leaf" transform="translate(420 260) rotate(200) scale(2.2)"/><use href="#leaf" transform="translate(300 120) rotate(150) scale(1.4)"/></g>
       <rect width="400" height="800" fill="url(#mist)"/>
       <g fill="#0d1610" className="sway"><use href="#leaf" transform="translate(-40 760) rotate(-60) scale(3)"/><use href="#leaf" transform="translate(-10 640) rotate(-20) scale(2.4)"/></g>
       <g fill="#0b130e" className="sway b"><use href="#leaf" transform="translate(440 720) rotate(235) scale(3.2)"/><use href="#leaf" transform="translate(430 560) rotate(190) scale(2.1)"/></g>
      </g>
      <g id="bird"><circle cx="32" cy="32" r="30" fill="#C9A24A"/><circle cx="32" cy="32" r="24" fill="none" stroke="#8d6f2c"/><path d="M17 35 Q25 22 36 26 L46 20 L41 29 Q44 39 32 42 L23 41 Z" fill="#8d6f2c"/><circle cx="38" cy="27" r="1.5" fill="#C9A24A"/></g>
     </defs>
    </svg>
    
  );
}
