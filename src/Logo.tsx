type LogoProps = { className?: string; title?: string };

// Pearl's Candy Crush Corner wordmark: chef hat, script lettering, splash marks and swoosh.
// Rendered inline so it uses the page's Lobster web font and stays sharp at any size.
export default function Logo({ className, title = "Pearl's Candy Crush Corner" }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 640 330" role="img" aria-label={title}>
      <title>{title}</title>

      {/* Chef hat */}
      <g transform="translate(320 52)" stroke="var(--pink, #E50862)" strokeWidth="6" strokeLinejoin="round">
        <path d="M-34 14C-58 14-62-16-40-22C-38-44-10-50 0-36C10-50 38-44 40-22C62-16 58 14 34 14Z" fill="#fff" />
        <rect x="-30" y="12" width="60" height="22" rx="5" fill="#fff" />
      </g>

      {/* Splash marks */}
      <g fill="none" stroke="var(--pink, #E50862)" strokeWidth="9" strokeLinecap="round">
        <path d="M86 128L52 112M92 156L50 158M96 184L64 200" />
        <path d="M554 128L588 112M548 156L590 158M544 184L576 200" />
      </g>

      {/* Pearl's */}
      <text x="322" y="182" textAnchor="middle" fontFamily="'Lobster', cursive" fontSize="138" fill="var(--pink-deep, #A8034A)">Pearl’s</text>
      <text x="320" y="176" textAnchor="middle" fontFamily="'Lobster', cursive" fontSize="138" fill="var(--pink, #E50862)" stroke="#fff" strokeWidth="3" paintOrder="stroke">Pearl’s</text>

      {/* Candy Crush Corner */}
      <text x="321" y="260" textAnchor="middle" fontFamily="'Lobster', cursive" fontSize="64" fill="var(--pink-deep, #A8034A)">Candy Crush Corner</text>
      <text x="320" y="257" textAnchor="middle" fontFamily="'Lobster', cursive" fontSize="64" fill="var(--pink, #E50862)">Candy Crush Corner</text>

      {/* Swoosh */}
      <path d="M150 300Q320 270 500 296Q330 284 150 300Z" fill="var(--pink, #E50862)" stroke="var(--pink, #E50862)" strokeWidth="5" strokeLinejoin="round" />
    </svg>
  );
}
