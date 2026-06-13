import * as React from "react"

// 1. Interactive Server Rack Component
export const InteractiveServerRack = () => {
  const [hovered, setHovered] = React.useState(false)
  return (
    <div 
      className="absolute bottom-10 left-[6%] w-52 h-52 z-0 hidden lg:block transition-all duration-500 animate-float-slow select-none cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ transform: hovered ? "scale(1.08) translateY(-5px)" : "scale(1)" }}
    >
      <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
        {/* Main server rack cabinet */}
        <rect x="20" y="20" width="160" height="160" rx="12" fill="white" stroke={hovered ? "var(--secondary)" : "var(--primary)"} strokeWidth="3" className="transition-colors duration-300" />
        <rect x="30" y="30" width="140" height="140" rx="8" fill="#f8fafc" stroke="var(--border)" strokeWidth="1" />
        
        {/* Server Unit 1 (Top) */}
        <rect x="40" y="45" width="120" height="30" rx="4" fill="white" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="1.5" className="transition-colors duration-300" />
        <line x1="50" y1="60" x2="110" y2="60" stroke="var(--border)" strokeWidth="2" />
        {/* Blinking LEDs */}
        <circle cx="130" cy="60" r="3" fill="#22c55e" className="animate-pulse" />
        <circle cx="140" cy="60" r="3" fill={hovered ? "var(--secondary)" : "#94a3b8"} className={hovered ? "animate-ping" : ""} />
        <circle cx="150" cy="60" r="3" fill="#3b82f6" />

        {/* Server Unit 2 (Middle) */}
        <rect x="40" y="85" width="120" height="30" rx="4" fill="white" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="1.5" className="transition-colors duration-300" />
        <line x1="50" y1="100" x2="110" y2="100" stroke="var(--border)" strokeWidth="2" />
        {/* Blinking LEDs */}
        <circle cx="130" cy="100" r="3" fill="#22c55e" />
        <circle cx="140" cy="100" r="3" fill="#eab308" className="animate-pulse" />
        <circle cx="150" cy="100" r="3" fill={hovered ? "var(--secondary)" : "#3b82f6"} />

        {/* Server Unit 3 (Bottom) */}
        <rect x="40" y="125" width="120" height="30" rx="4" fill="white" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="1.5" className="transition-colors duration-300" />
        <line x1="50" y1="140" x2="110" y2="140" stroke="var(--border)" strokeWidth="2" />
        {/* Blinking LEDs */}
        <circle cx="130" cy="140" r="3" fill={hovered ? "var(--secondary)" : "#22c55e"} className="animate-pulse" />
        <circle cx="140" cy="140" r="3" fill="#94a3b8" />
        <circle cx="150" cy="140" r="3" fill="#22c55e" />

        {/* Decorative ventilation slits */}
        <line x1="80" y1="170" x2="120" y2="170" stroke="var(--border)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  )
}

// 2. Interactive Network Cloud Router Component
export const InteractiveNetworkCloud = () => {
  const [hovered, setHovered] = React.useState(false)
  return (
    <div 
      className="absolute top-10 right-[8%] w-56 h-56 z-0 hidden lg:block transition-all duration-500 animate-float-medium select-none cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ transform: hovered ? "scale(1.08) translateY(5px)" : "scale(1)" }}
    >
      <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
        {/* Center Cloud Hub */}
        <path 
          d="M100 45 C70 45, 55 65, 55 85 C40 85, 30 100, 30 115 C30 135, 45 145, 70 145 L135 145 C155 145, 170 135, 170 115 C170 95, 155 85, 135 85 C135 65, 120 45, 100 45 Z" 
          fill="white" 
          stroke={hovered ? "var(--secondary)" : "var(--primary)"} 
          strokeWidth="3" 
          className="transition-colors duration-300"
        />

        {/* Orbiting Client Satellite nodes */}
        <circle cx="45" cy="55" r="8" fill="white" stroke="var(--border)" strokeWidth="1.5" />
        <circle cx="45" cy="55" r="4" fill="var(--primary)" />

        <circle cx="155" cy="65" r="8" fill="white" stroke="var(--border)" strokeWidth="1.5" />
        <circle cx="155" cy="65" r="4" fill="var(--secondary)" />

        <circle cx="145" cy="155" r="8" fill="white" stroke="var(--border)" strokeWidth="1.5" />
        <circle cx="145" cy="155" r="4" fill="var(--primary)" />

        {/* Connected nodes lines */}
        <line 
          x1="53" y1="61" x2="75" y2="78" 
          stroke={hovered ? "var(--secondary)" : "var(--border)"} 
          strokeWidth="1.5" 
          className={hovered ? "animate-pulse-dash" : ""} 
          style={{ strokeDasharray: "4" }} 
        />
        <line 
          x1="147" y1="71" x2="128" y2="88" 
          stroke={hovered ? "var(--secondary)" : "var(--border)"} 
          strokeWidth="1.5" 
          className={hovered ? "animate-pulse-dash" : ""} 
          style={{ strokeDasharray: "4" }} 
        />
        <line 
          x1="139" y1="149" x2="122" y2="135" 
          stroke={hovered ? "var(--secondary)" : "var(--border)"} 
          strokeWidth="1.5" 
          className={hovered ? "animate-pulse-dash" : ""} 
          style={{ strokeDasharray: "4" }} 
        />

        {/* Cloud Internal Nodes */}
        <circle cx="85" cy="115" r="6" fill="#3b82f6" />
        <circle cx="115" cy="115" r="6" fill="#22c55e" />
        <line x1="91" y1="115" x2="109" y2="115" stroke="var(--border)" strokeWidth="2" />
      </svg>
    </div>
  )
}

// 3. Interactive Code Terminal Console Component
export const InteractiveTerminalWindow = () => {
  const [hovered, setHovered] = React.useState(false)
  return (
    <div 
      className="absolute top-16 left-[8%] w-52 h-44 z-0 hidden lg:block transition-all duration-500 animate-float-medium select-none cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ transform: hovered ? "scale(1.08) rotate(1deg)" : "scale(1)" }}
    >
      <div className={`w-full h-full bg-white rounded-xl border ${hovered ? "border-secondary" : "border-black/5"} shadow-xs overflow-hidden transition-colors duration-300`}>
        {/* Terminal Header */}
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-black/5 bg-slate-50">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
          <span className="text-[9px] text-muted-foreground ml-2 font-mono">banglar-shiksha.sh</span>
        </div>
        {/* Code Content */}
        <div className="p-4 font-mono text-[10px] space-y-1.5 text-left">
          <div className="flex gap-1.5">
            <span className="text-secondary">$</span>
            <span className="text-primary font-bold">npm run deploy</span>
          </div>
          <div className="text-muted-foreground text-[9px] leading-relaxed">
            <div>&gt; compiling typescript sources...</div>
            <div className="flex gap-1">
              &gt; assets: <span className={hovered ? "text-secondary font-bold" : "text-foreground font-semibold"}>dist/index.html</span>
            </div>
            <div>&gt; transfer success (Webel Server)</div>
            <div className="flex items-center gap-1 mt-1 text-green-600 font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-ping" />
              STATUS: STABLE (SLA 100%)
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// 4. Interactive Scanner Digitization Component
export const InteractiveScannerDigitization = () => {
  const [hovered, setHovered] = React.useState(false)
  return (
    <div 
      className="absolute bottom-16 right-[10%] w-52 h-52 z-0 hidden lg:block transition-all duration-500 animate-float-slow select-none cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ transform: hovered ? "scale(1.08) translateY(-5px)" : "scale(1)" }}
    >
      <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
        {/* Scanner Body Base */}
        <rect x="25" y="30" width="150" height="140" rx="8" fill="white" stroke={hovered ? "var(--secondary)" : "var(--primary)"} strokeWidth="3" className="transition-colors duration-300" />
        <rect x="35" y="40" width="130" height="120" rx="4" fill="#f8fafc" stroke="var(--border)" strokeWidth="1" />
        
        {/* Document Page sheet */}
        <rect x="55" y="55" width="90" height="90" fill="white" stroke="var(--border)" strokeWidth="1.5" />
        {/* Lines of text on page */}
        <line x1="65" y1="70" x2="135" y2="70" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="65" y1="85" x2="125" y2="85" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="65" y1="100" x2="135" y2="100" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="65" y1="115" x2="115" y2="115" stroke="#cbd5e1" strokeWidth="2" />

        {/* Sweeping Laser Bar (Animated on hover) */}
        {hovered && (
          <g>
            {/* The sweeping laser line */}
            <line x1="38" y1="0" x2="162" y2="0" stroke="var(--secondary)" strokeWidth="3.5" className="animate-laser" />
            {/* Laser reflection overlay */}
            <rect x="38" y="0" width="124" height="8" fill="url(#laser-glow)" className="animate-laser" />
          </g>
        )}

        {/* Scanner lid hinge */}
        <rect x="60" y="24" width="80" height="6" rx="2" fill="#94a3b8" />

        {/* Gradients */}
        <defs>
          <linearGradient id="laser-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--secondary)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--secondary)" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

// 5. Interactive Spot Reader Component (Utility Billing)
export const InteractiveSpotReader = () => {
  const [hovered, setHovered] = React.useState(false)
  return (
    <div 
      className="absolute top-[28%] right-[5%] w-48 h-48 z-0 hidden xl:block transition-all duration-500 animate-float-medium select-none cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ transform: hovered ? "scale(1.08) rotate(-1deg)" : "scale(1)" }}
    >
      <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
        {/* Handheld Device Body */}
        <rect x="45" y="25" width="110" height="150" rx="16" fill="white" stroke={hovered ? "var(--secondary)" : "var(--primary)"} strokeWidth="3" className="transition-colors duration-300" />
        
        {/* Screen */}
        <rect x="55" y="35" width="90" height="70" rx="6" fill="#0f172a" />
        {/* Billing display text */}
        <text x="65" y="55" fill="#22c55e" fontSize="8" fontFamily="monospace" fontWeight="bold">METER READ</text>
        <text x="65" y="70" fill="white" fontSize="11" fontFamily="monospace" fontWeight="bold">KWH: 2,485</text>
        <text x="65" y="85" fill={hovered ? "var(--secondary)" : "#eab308"} fontSize="9" fontFamily="monospace" className="transition-colors duration-300">BILL: Rs.15,480</text>

        {/* Device keypad keys */}
        <rect x="60" y="115" width="18" height="12" rx="2" fill="#cbd5e1" stroke="var(--border)" strokeWidth="1" />
        <rect x="91" y="115" width="18" height="12" rx="2" fill="#cbd5e1" stroke="var(--border)" strokeWidth="1" />
        <rect x="122" y="115" width="18" height="12" rx="2" fill="#cbd5e1" stroke="var(--border)" strokeWidth="1" />

        <rect x="60" y="135" width="18" height="12" rx="2" fill="#cbd5e1" stroke="var(--border)" strokeWidth="1" />
        <rect x="91" y="135" width="18" height="12" rx="2" fill={hovered ? "var(--secondary)" : "#3b82f6"} className="transition-colors duration-300" />
        <rect x="122" y="135" width="18" height="12" rx="2" fill="#cbd5e1" stroke="var(--border)" strokeWidth="1" />

        {/* Bluetooth indicator beacon */}
        <circle cx="100" cy="18" r="3" fill="#3b82f6" className="animate-pulse" />
        <path d="M90 14A12 12 0 0 1 110 14" stroke="#3b82f6" strokeWidth="1" strokeLinecap="round" className={hovered ? "animate-signal" : ""} />
      </svg>
    </div>
  )
}

// 6. Interactive Database Globe (Central Background)
export const InteractiveDatabaseGlobe = () => {
  const [hovered, setHovered] = React.useState(false)
  return (
    <div 
      className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] md:w-[500px] md:h-[500px] z-0 opacity-15 hover:opacity-30 transition-opacity duration-700 select-none cursor-pointer pointer-events-auto"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
        {/* Outer rotating ring */}
        <circle 
          cx="200" 
          cy="200" 
          r="170" 
          stroke={hovered ? "var(--secondary)" : "var(--primary)"} 
          strokeWidth="1.5" 
          strokeDasharray="10 15 30 15" 
          className="animate-spin-slow transition-colors duration-500" 
        />
        
        {/* Inner reverse-rotating ring */}
        <circle 
          cx="200" 
          cy="200" 
          r="140" 
          stroke={hovered ? "var(--primary)" : "var(--border)"} 
          strokeWidth="1" 
          strokeDasharray="4 8" 
          className="animate-spin-reverse-slow transition-colors duration-500" 
        />

        {/* Central database nodes */}
        {/* DB 1 (Top Middle) */}
        <g transform="translate(200, 110)" className="transition-transform duration-300" style={{ transform: hovered ? "translate(200px, 100px) scale(1.1)" : "translate(200px, 110px)" }}>
          <ellipse cx="0" cy="0" rx="30" ry="12" fill="white" stroke={hovered ? "var(--secondary)" : "var(--primary)"} strokeWidth="2" />
          <path d="M-30 0 v14 c0 6 12 12 30 12 s30-6 30-12 v-14" fill="white" stroke={hovered ? "var(--secondary)" : "var(--primary)"} strokeWidth="2" />
          <path d="M-30 14 v14 c0 6 12 12 30 12 s30-6 30-12 v-14" fill="white" stroke={hovered ? "var(--secondary)" : "var(--primary)"} strokeWidth="2" />
          <ellipse cx="0" cy="0" rx="28" ry="10" fill="#f8fafc" />
        </g>

        {/* DB 2 (Bottom Left) */}
        <g transform="translate(110, 260)" className="transition-transform duration-300" style={{ transform: hovered ? "translate(100px, 270px) scale(1.1)" : "translate(110px, 260px)" }}>
          <ellipse cx="0" cy="0" rx="30" ry="12" fill="white" stroke={hovered ? "var(--primary)" : "var(--border)"} strokeWidth="2" />
          <path d="M-30 0 v14 c0 6 12 12 30 12 s30-6 30-12 v-14" fill="white" stroke={hovered ? "var(--primary)" : "var(--border)"} strokeWidth="2" />
          <path d="M-30 14 v14 c0 6 12 12 30 12 s30-6 30-12 v-14" fill="white" stroke={hovered ? "var(--primary)" : "var(--border)"} strokeWidth="2" />
          <ellipse cx="0" cy="0" rx="28" ry="10" fill="#f8fafc" />
        </g>

        {/* DB 3 (Bottom Right) */}
        <g transform="translate(290, 260)" className="transition-transform duration-300" style={{ transform: hovered ? "translate(300px, 270px) scale(1.1)" : "translate(290px, 260px)" }}>
          <ellipse cx="0" cy="0" rx="30" ry="12" fill="white" stroke={hovered ? "var(--primary)" : "var(--border)"} strokeWidth="2" />
          <path d="M-30 0 v14 c0 6 12 12 30 12 s30-6 30-12 v-14" fill="white" stroke={hovered ? "var(--primary)" : "var(--border)"} strokeWidth="2" />
          <path d="M-30 14 v14 c0 6 12 12 30 12 s30-6 30-12 v-14" fill="white" stroke={hovered ? "var(--primary)" : "var(--border)"} strokeWidth="2" />
          <ellipse cx="0" cy="0" rx="28" ry="10" fill="#f8fafc" />
        </g>

        {/* Dynamic connection lines between DBs */}
        <path 
          d="M200 138 L110 248 M200 138 L290 248 M110 260 L290 260" 
          stroke={hovered ? "var(--secondary)" : "var(--border)"} 
          strokeWidth="2" 
          strokeDasharray={hovered ? "" : "5 5"} 
          className="transition-all duration-500" 
        />

        {/* Data transmission packet indicator */}
        <circle cx="200" cy="200" r="12" fill="white" stroke={hovered ? "var(--secondary)" : "var(--primary)"} strokeWidth="2" />
        <circle cx="200" cy="200" r="6" fill={hovered ? "var(--secondary)" : "#22c55e"} className="animate-pulse" />
      </svg>
    </div>
  )
}

// 7. Interactive CPU Core (Lower Center Background)
export const InteractiveCpuCore = () => {
  const [hovered, setHovered] = React.useState(false)
  return (
    <div 
      className="absolute left-1/2 bottom-[5%] -translate-x-1/2 w-[280px] h-[280px] md:w-[450px] md:h-[450px] z-0 opacity-10 hover:opacity-20 transition-opacity duration-700 select-none cursor-pointer pointer-events-auto"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg viewBox="0 0 300 300" fill="none" className="w-full h-full">
        {/* Main CPU Die body */}
        <rect 
          x="100" 
          y="100" 
          width="100" 
          height="100" 
          rx="8" 
          fill="white" 
          stroke={hovered ? "var(--secondary)" : "var(--primary)"} 
          strokeWidth="3" 
          className="transition-colors duration-300" 
        />
        <rect x="115" y="115" width="70" height="70" rx="4" fill="#f8fafc" stroke="var(--border)" strokeWidth="1" />
        
        {/* Center core emitter */}
        <rect 
          x="130" 
          y="130" 
          width="40" 
          height="40" 
          rx="2" 
          fill={hovered ? "var(--secondary)" : "var(--primary)"} 
          className="transition-colors duration-300"
          style={{ opacity: hovered ? 0.85 : 0.4 }} 
        />

        {/* Pin traces extending outwards */}
        {/* Top pins */}
        <line x1="120" y1="100" x2="120" y2="60" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="2" strokeDasharray={hovered ? "" : "4 4"} />
        <line x1="150" y1="100" x2="150" y2="40" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="2" />
        <line x1="180" y1="100" x2="180" y2="60" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="2" strokeDasharray={hovered ? "" : "4 4"} />
        
        {/* Bottom pins */}
        <line x1="120" y1="200" x2="120" y2="240" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="2" strokeDasharray={hovered ? "" : "4 4"} />
        <line x1="150" y1="200" x2="150" y2="260" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="2" />
        <line x1="180" y1="200" x2="180" y2="240" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="2" strokeDasharray={hovered ? "" : "4 4"} />

        {/* Left pins */}
        <line x1="100" y1="120" x2="60" y2="120" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="2" strokeDasharray={hovered ? "" : "4 4"} />
        <line x1="100" y1="150" x2="40" y2="150" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="2" />
        <line x1="100" y1="180" x2="60" y2="180" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="2" strokeDasharray={hovered ? "" : "4 4"} />

        {/* Right pins */}
        <line x1="200" y1="120" x2="240" y2="120" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="2" strokeDasharray={hovered ? "" : "4 4"} />
        <line x1="200" y1="150" x2="260" y2="150" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="2" />
        <line x1="200" y1="180" x2="240" y2="180" stroke={hovered ? "var(--secondary)" : "var(--border)"} strokeWidth="2" strokeDasharray={hovered ? "" : "4 4"} />

        {/* Flowing data packets (circles) on traces */}
        {hovered && (
          <g>
            <circle cx="150" cy="100" r="3" fill="var(--secondary)" className="animate-ping"><animate attributeName="cy" values="100;40" dur="1.5s" repeatCount="indefinite" /></circle>
            <circle cx="150" cy="200" r="3" fill="var(--secondary)" className="animate-ping"><animate attributeName="cy" values="200;260" dur="1.5s" repeatCount="indefinite" /></circle>
            <circle cx="100" cy="150" r="3" fill="var(--secondary)" className="animate-ping"><animate attributeName="cx" values="100;40" dur="1.5s" repeatCount="indefinite" /></circle>
            <circle cx="200" cy="150" r="3" fill="var(--secondary)" className="animate-ping"><animate attributeName="cx" values="200;260" dur="1.5s" repeatCount="indefinite" /></circle>
          </g>
        )}
      </svg>
    </div>
  )
}

// 8. Interactive Security Shield (Upper Center Background)
export const InteractiveSecurityShield = () => {
  const [hovered, setHovered] = React.useState(false)
  return (
    <div 
      className="absolute left-[38%] top-[10%] w-32 h-32 z-0 opacity-10 hover:opacity-20 transition-opacity duration-500 select-none cursor-pointer pointer-events-auto hidden md:block"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ transform: hovered ? "scale(1.08)" : "scale(1)" }}
    >
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
        {/* Shield outline */}
        <path 
          d="M50 15 L80 25 V55 C80 75 50 88 50 88 C50 88 20 75 20 55 V25 L50 15 Z" 
          fill="white" 
          stroke={hovered ? "var(--secondary)" : "var(--primary)"} 
          strokeWidth="2" 
          className="transition-colors duration-300"
        />
        
        {/* Lock body */}
        <rect x="42" y="48" width="16" height="12" rx="2" fill={hovered ? "var(--secondary)" : "var(--primary)"} className="transition-colors duration-300" />
        {/* Lock shackle */}
        <path 
          d="M45 48 V42 C45 39, 55 39, 55 42 V48" 
          stroke={hovered ? "var(--secondary)" : "var(--primary)"} 
          strokeWidth="1.5" 
          className="transition-colors duration-300" 
        />
        
        {/* Diagonal scanned lines */}
        {hovered && (
          <line x1="25" y1="35" x2="75" y2="75" stroke="var(--secondary)" strokeWidth="1" strokeDasharray="2 2" />
        )}
      </svg>
    </div>
  )
}
