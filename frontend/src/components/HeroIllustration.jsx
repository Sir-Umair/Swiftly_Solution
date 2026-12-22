export default function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[540px] mx-auto overflow-hidden sm:overflow-visible">
      <svg
        viewBox="0 0 520 400"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="SEO specialist surrounded by search, backlink, page, growth, and verification icons"
      >
        <defs>
          <radialGradient id="charStageGlow" cx="52%" cy="54%" r="48%">
            <stop offset="0%" stopColor="#70B9E8" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#2864A8" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="charSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F7D3B6" />
            <stop offset="65%" stopColor="#E6B28C" />
            <stop offset="100%" stopColor="#D1936A" />
          </linearGradient>
          <linearGradient id="charHair" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3E322C" />
            <stop offset="55%" stopColor="#261D19" />
            <stop offset="100%" stopColor="#191310" />
          </linearGradient>
          <linearGradient id="charBlazer" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#285082" />
            <stop offset="55%" stopColor="#193860" />
            <stop offset="100%" stopColor="#142D4E" />
          </linearGradient>
          <linearGradient id="charPants" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B536E" />
            <stop offset="65%" stopColor="#263B52" />
            <stop offset="100%" stopColor="#1A293B" />
          </linearGradient>
          <linearGradient id="charShoe" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="charChrome" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="50%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <radialGradient id="charLens" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#70B9E8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#2864A8" stopOpacity="0.18" />
          </radialGradient>
          <filter id="seoIconShadow" x="-20%" y="-20%" width="140%" height="145%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#142D4E" floodOpacity="0.09" />
          </filter>
        </defs>

        <circle cx="265" cy="210" r="180" fill="url(#charStageGlow)" />

        <ellipse
          cx="265"
          cy="210"
          rx="185"
          ry="118"
          fill="none"
          stroke="#2864A8"
          strokeOpacity="0.09"
          strokeWidth="1.2"
          strokeDasharray="5 7"
          transform="rotate(-10 265 210)"
        />
        <ellipse
          cx="265"
          cy="210"
          rx="145"
          ry="155"
          fill="none"
          stroke="#70B9E8"
          strokeOpacity="0.14"
          strokeWidth="1"
          strokeDasharray="3 6"
          transform="rotate(18 265 210)"
        />

        <ellipse cx="260" cy="364" rx="74" ry="10" fill="#142D4E" className="char-ground-shadow" />

        {/* 1. Search Pill */}
        <g className="seo-float-1" filter="url(#seoIconShadow)">
          <rect x="44" y="88" width="116" height="36" rx="18" fill="#FFFFFF" stroke="#E5EAF1" strokeWidth="1.5" />
          <circle cx="64" cy="106" r="9.5" fill="#F4F7FB" />
          <path
            d="M70.5,103 A7,7 0 1,0 71,107.5 L64.5,107.5"
            fill="none"
            stroke="#2864A8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M58.5,101.5 A7,7 0 0,1 69.5,101" fill="none" stroke="#70B9E8" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="81" y="102" width="46" height="7" rx="3.5" fill="#E5EAF1" />
          <circle cx="141" cy="105" r="4.5" fill="none" stroke="#2864A8" strokeWidth="1.6" />
          <line x1="144.2" y1="108.2" x2="147.5" y2="111.5" stroke="#2864A8" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* 2. Magnifier Badge */}
        <g className="seo-float-2" filter="url(#seoIconShadow)">
          <rect x="64" y="198" width="46" height="46" rx="12" fill="#FFFFFF" stroke="#E5EAF1" strokeWidth="1.5" />
          <circle cx="84.5" cy="218.5" r="9.5" fill="url(#charLens)" stroke="#2864A8" strokeWidth="2.2" />
          <line x1="91.5" y1="225.5" x2="98" y2="232" stroke="#142D4E" strokeWidth="2.6" strokeLinecap="round" />
        </g>

        {/* 3. Backlink Icon */}
        <g className="seo-float-3" filter="url(#seoIconShadow)">
          <rect x="90" y="284" width="50" height="42" rx="11" fill="#FFFFFF" stroke="#E5EAF1" strokeWidth="1.5" />
          <g transform="translate(101, 299) rotate(-24)">
            <rect x="0" y="4" width="16" height="8" rx="4" fill="none" stroke="#70B9E8" strokeWidth="2.6" />
            <rect x="10" y="4" width="16" height="8" rx="4" fill="none" stroke="#2864A8" strokeWidth="2.6" />
          </g>
        </g>

        {/* 4. Editorial Page Icon */}
        <g className="seo-float-4" filter="url(#seoIconShadow)">
          <rect x="372" y="64" width="66" height="54" rx="10" fill="#FFFFFF" stroke="#E5EAF1" strokeWidth="1.5" />
          <rect x="372" y="64" width="66" height="14" rx="10" fill="#F4F7FB" />
          <circle cx="382" cy="71" r="2" fill="#94A3B8" />
          <circle cx="389" cy="71" r="2" fill="#94A3B8" />
          <rect x="381" y="85" width="32" height="5" rx="2.5" fill="#142D4E" />
          <rect x="381" y="95" width="46" height="4" rx="2" fill="#CBD5E1" />
          <rect x="381" y="104" width="28" height="4" rx="2" fill="#2864A8" />
        </g>

        {/* 5. Upward Growth Icon */}
        <g className="seo-float-1" filter="url(#seoIconShadow)">
          <rect x="404" y="176" width="52" height="48" rx="12" fill="#FFFFFF" stroke="#E5EAF1" strokeWidth="1.5" />
          <path
            d="M415,210 L424,200 L431,205 L443,190"
            fill="none"
            stroke="#2864A8"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M435,190 L443,190 L443,198"
            fill="none"
            stroke="#2864A8"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* 6. Verified Badge */}
        <g className="seo-float-2" filter="url(#seoIconShadow)">
          <rect x="378" y="274" width="54" height="44" rx="12" fill="#FFFFFF" stroke="#E5EAF1" strokeWidth="1.5" />
          <circle cx="405" cy="296" r="12" fill="#EBF3FC" stroke="#2864A8" strokeWidth="1.8" />
          <path
            d="M399.5,296.5 L403.5,300.5 L411,292"
            fill="none"
            stroke="#0F766E"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Character */}
        <g className="char-idle-active">
          {/* Left Leg */}
          <path
            d="M232,262 L226,336 C226,341 230,344 236,344 L248,344 C252,344 255,341 255,336 L256,268 Z"
            fill="url(#charPants)"
          />
          <path
            d="M214,348 C214,340 226,337 240,337 C250,337 256,342 256,348 L256,354 L214,354 Z"
            fill="url(#charShoe)"
          />
          <rect x="212" y="352" width="46" height="4.5" rx="2.25" fill="#475569" />

          {/* Right Leg */}
          <path
            d="M262,264 L268,336 C268,341 272,344 278,344 L290,344 C294,344 297,341 297,336 L290,262 Z"
            fill="url(#charPants)"
          />
          <path
            d="M266,348 C266,341 272,337 284,337 C298,337 308,340 308,348 L308,354 L266,354 Z"
            fill="url(#charShoe)"
          />
          <rect x="264" y="352" width="46" height="4.5" rx="2.25" fill="#475569" />

          {/* Left Arm + Magnifier */}
          <path
            d="M222,188 C202,196 186,214 178,224 L188,236 C202,226 216,212 228,204 Z"
            fill="url(#charBlazer)"
          />
          <rect x="169" y="198" width="9" height="46" rx="4.5" fill="url(#charChrome)" transform="rotate(-14 173 220)" />
          <circle cx="164" cy="172" r="28" fill="url(#charChrome)" />
          <circle cx="164" cy="172" r="22" fill="url(#charLens)" />
          <path
            d="M150,158 C155,153 163,152 170,154"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.85"
          />
          <circle cx="178" cy="226" r="9" fill="url(#charSkin)" />

          {/* Torso */}
          <path
            d="M222,182 C222,170 238,164 260,164 C282,164 298,170 298,182 L296,266 L224,266 Z"
            fill="url(#charBlazer)"
          />
          <path d="M244,165 L260,214 L276,165 Z" fill="#FFFFFF" />
          <path d="M244,165 L234,186 L246,192 L260,214 Z" fill="#142D4E" />
          <path d="M276,165 L286,186 L274,192 L260,214 Z" fill="#142D4E" />
          <path d="M274,206 L286,206 L284,199 L276,201 Z" fill="#70B9E8" />

          {/* Right Arm (Thumbs Up) */}
          <path
            d="M294,186 C312,192 326,208 338,200 L345,214 C330,224 312,216 292,206 Z"
            fill="url(#charBlazer)"
          />
          <g transform="translate(336, 174)">
            <rect x="4" y="14" width="22" height="19" rx="7" fill="url(#charSkin)" />
            <line x1="15" y1="19" x2="24" y2="19" stroke="#D1936A" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="15" y1="24" x2="24" y2="24" stroke="#D1936A" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="15" y1="29" x2="23" y2="29" stroke="#D1936A" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M8,16 L8,4 C8,0 14,0 15,4 L16,14 Z" fill="url(#charSkin)" />
          </g>

          {/* Neck & Head */}
          <rect x="248" y="148" width="24" height="20" rx="8" fill="url(#charSkin)" />
          <circle cx="220" cy="112" r="9.5" fill="url(#charSkin)" />
          <circle cx="300" cy="112" r="9.5" fill="url(#charSkin)" />
          <rect x="223" y="62" width="74" height="90" rx="36" fill="url(#charSkin)" />

          {/* Hair */}
          <path
            d="M220,96 C218,60 238,44 265,45 C288,46 300,62 300,92 C296,75 282,66 260,66 C238,66 226,76 220,96 Z"
            fill="url(#charHair)"
          />
          <path d="M236,46 C246,37 268,38 278,48 C268,54 248,54 236,46 Z" fill="url(#charHair)" />

          {/* Beard & Smile */}
          <path
            d="M223,116 C223,146 238,159 260,159 C282,159 297,146 297,116 C293,128 282,135 260,135 C238,135 227,128 223,116 Z"
            fill="url(#charHair)"
            opacity="0.92"
          />
          <path d="M245,128 C252,124 268,124 275,128" fill="none" stroke="#1E1714" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M248,132 C255,138 265,138 272,132 Z" fill="#FFFFFF" />

          {/* Eyebrows */}
          <path d="M235,89 C240,86 248,86 253,89" fill="none" stroke="#261D19" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M267,89 C272,86 280,86 285,89" fill="none" stroke="#261D19" strokeWidth="3.2" strokeLinecap="round" />

          {/* Eyes */}
          <g className="char-eye-blink">
            <ellipse cx="244" cy="103" rx="7.5" ry="8.5" fill="#FFFFFF" />
            <circle cx="245" cy="103" r="4.2" fill="#142D4E" />
            <circle cx="246.5" cy="101.5" r="1.5" fill="#FFFFFF" />
            <ellipse cx="276" cy="103" rx="7.5" ry="8.5" fill="#FFFFFF" />
            <circle cx="275" cy="103" r="4.2" fill="#142D4E" />
            <circle cx="276.5" cy="101.5" r="1.5" fill="#FFFFFF" />
          </g>

          {/* Nose & Glasses */}
          <ellipse cx="260" cy="115" rx="7.5" ry="6" fill="#DDA078" />
          <circle cx="244" cy="103" r="12.5" fill="none" stroke="#142D4E" strokeWidth="2.6" />
          <circle cx="276" cy="103" r="12.5" fill="none" stroke="#142D4E" strokeWidth="2.6" />
          <line x1="256.5" y1="103" x2="263.5" y2="103" stroke="#142D4E" strokeWidth="2.4" />
          <line x1="223" y1="101" x2="231.5" y2="103" stroke="#142D4E" strokeWidth="2.4" />
          <line x1="288.5" y1="103" x2="297" y2="101" stroke="#142D4E" strokeWidth="2.4" />
        </g>
      </svg>
    </div>
  );
}
