import { useState, type CSSProperties } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import Logo from './Logo';

const FLAVOURS = [
  { name: 'Raspberry', colour: '#E50862' },
  { name: 'Orange', colour: '#FB6600' },
  { name: 'Pineapple', colour: '#FAD002' },
  { name: 'Blueberry', colour: '#0086F2' },
  { name: 'Cream Soda', colour: '#52C5FB' },
];

function SlushieCup({ top, bottom }: { top: string; bottom: string }) {
  return (
    <svg className="cs-cup" viewBox="0 0 300 420" role="img" aria-label={`Slushie with ${FLAVOURS.find(f => f.colour === top)?.name} on top and ${FLAVOURS.find(f => f.colour === bottom)?.name} on the bottom`}>
      <defs>
        <clipPath id="cup-body"><path d="M58 168H242L222 388Q150 404 78 388Z" /></clipPath>
        <clipPath id="cup-dome"><path d="M52 168Q52 64 150 60Q248 64 248 168Z" /></clipPath>
        <pattern id="crushed-ice" width="46" height="42" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="7" r="4" fill="#fff" opacity=".4" />
          <circle cx="21" cy="4" r="2.4" fill="#fff" opacity=".3" />
          <circle cx="35" cy="11" r="4.6" fill="#fff" opacity=".32" />
          <circle cx="14" cy="21" r="3" fill="#fff" opacity=".28" />
          <circle cx="29" cy="26" r="2" fill="#fff" opacity=".45" />
          <circle cx="42" cy="31" r="3.2" fill="#fff" opacity=".26" />
          <circle cx="7" cy="35" r="2.6" fill="#fff" opacity=".34" />
          <circle cx="22" cy="38" r="4.2" fill="#fff" opacity=".24" />
          <circle cx="27" cy="15" r="1.8" fill="#000" opacity=".1" />
          <circle cx="38" cy="22" r="2.2" fill="#000" opacity=".08" />
          <circle cx="10" cy="28" r="1.6" fill="#000" opacity=".1" />
          <circle cx="33" cy="38" r="1.8" fill="#000" opacity=".08" />
        </pattern>
        <linearGradient id="cup-shine" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".25" stopColor="#fff" stopOpacity="0" />
          <stop offset=".8" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity=".35" />
        </linearGradient>
      </defs>

      <ellipse cx="150" cy="398" rx="110" ry="12" fill="#6D010A" opacity=".12" />

      {/* Straw */}
      <g transform="rotate(14 196 120)">
        <rect x="186" y="4" width="20" height="200" rx="5" fill="#E50862" />
        <rect x="190" y="4" width="5" height="200" fill="#fff" opacity=".35" />
      </g>

      {/* Slush in the dome (top flavour) */}
      <g clipPath="url(#cup-dome)">
        <path className="cs-slush" style={{ fill: top }} d="M58 172Q56 118 96 104Q112 80 146 88Q176 74 204 98Q246 112 242 172Z" />
        <rect width="300" height="200" fill="url(#crushed-ice)" />
      </g>

      {/* Slush in the cup: top flavour above, bottom flavour below */}
      <g clipPath="url(#cup-body)">
        <rect className="cs-slush" style={{ fill: top }} x="40" y="160" width="220" height="110" />
        <path className="cs-slush" style={{ fill: bottom }} d="M40 268Q80 250 115 266T190 262T260 258V400H40Z" />
        <rect y="160" width="300" height="240" fill="url(#crushed-ice)" />
        <rect y="160" width="300" height="240" fill="url(#cup-shine)" />
      </g>

      {/* Clear dome lid and cup rim */}
      <path d="M52 168Q52 64 150 60Q248 64 248 168" fill="#fff" fillOpacity=".16" stroke="#fff" strokeOpacity=".85" strokeWidth="4" />
      <path d="M86 126Q96 92 128 80" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="7" strokeLinecap="round" />
      <rect x="44" y="160" width="212" height="16" rx="8" fill="#fff" fillOpacity=".55" stroke="#fff" strokeWidth="3" />
      <path d="M58 176L78 388Q150 404 222 388L242 176" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="4" />

      {/* Label */}
      <g transform="translate(150 300) rotate(-3)">
        <rect x="-62" y="-30" width="124" height="60" rx="12" fill="#FBD3E0" stroke="#fff" strokeWidth="3" />
        <text y="2" textAnchor="middle" fontFamily="'Lobster', cursive" fontSize="30" fill="#E50862">Pearl’s</text>
        <text y="22" textAnchor="middle" fontFamily="'Lobster', cursive" fontSize="13" fill="#A8034A">Candy Crush Corner</text>
      </g>

      {/* Condensation drops */}
      <g fill="#fff" opacity=".7">
        <ellipse cx="88" cy="214" rx="3" ry="4.5" />
        <ellipse cx="210" cy="236" rx="2.5" ry="4" />
        <ellipse cx="96" cy="356" rx="2.5" ry="4" />
        <ellipse cx="200" cy="346" rx="3" ry="4.5" />
      </g>

      {/* Ice cubes */}
      <g stroke="#fff" strokeWidth="2.5" fill="#fff" fillOpacity=".45">
        <rect x="18" y="360" width="38" height="34" rx="8" transform="rotate(-14 37 377)" />
        <rect x="240" y="366" width="32" height="28" rx="7" transform="rotate(12 256 380)" />
      </g>
    </svg>
  );
}

function FlavourPicker({ label, value, onChange }: { label: string; value: string; onChange: (colour: string) => void }) {
  return (
    <fieldset className="cs-picker">
      <legend>{label}</legend>
      <div>
        {FLAVOURS.map(flavour => (
          <label key={flavour.name}>
            <input type="radio" name={label} checked={value === flavour.colour} onChange={() => onChange(flavour.colour)} />
            <span><i style={{ background: flavour.colour }} />{flavour.name}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function ComingSoon() {
  const [top, setTop] = useState(FLAVOURS[3].colour);
  const [bottom, setBottom] = useState(FLAVOURS[0].colour);

  return (
    <main className="coming-soon">
      <header className="cs-top">
        <Logo className="cs-logo" />
      </header>

      <section className="cs-band">
        <div className="cs-bubbles" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <span key={i} style={{ '--i': i } as CSSProperties} />)}</div>

        <div className="cs-copy">
          <p className="cs-badge"><Sparkles size={16} /> Opening soon</p>
          <h1>Something<br />sweet is<br /><span>coming.</span></h1>
          <p className="cs-mix">Mix your own flavours!</p>
          <p className="cs-hint">Choose a flavour for the top and another for the bottom.</p>
          <FlavourPicker label="Top" value={top} onChange={setTop} />
          <FlavourPicker label="Bottom" value={bottom} onChange={setBottom} />
        </div>

        <div className="cs-visual">
          <SlushieCup top={top} bottom={bottom} />
        </div>
      </section>

      <footer className="cs-footer">
        <span>Support Small Business</span>
        <Heart size={18} fill="currentColor" />
      </footer>
    </main>
  );
}
