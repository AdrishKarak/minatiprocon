import * as React from "react"

// Software & Web Development Icon
export const SoftwareIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
    <line x1="14" y1="4" x2="10" y2="20" />
  </svg>
)

// IT Supplies & Maintenance Icon
export const SuppliesIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
)

// IT Networking Icon
export const NetworkIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="16" y="16" width="6" height="6" rx="1" />
    <rect x="2" y="16" width="6" height="6" rx="1" />
    <rect x="9" y="2" width="6" height="6" rx="1" />
    <path d="M12 8v8M5 16v-4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" />
  </svg>
)

// Human Resource Outsourcing Icon
export const HrIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

// Scanning/Digitization Icon
export const DigitizationIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4" />
    <polyline points="14 2 14 8 20 8" />
    <path d="M2 14h10" />
    <path d="M6 10v8" />
    <path d="M10 14-2-2" />
  </svg>
)

// Android based Spot Meter Reading System Icon
export const SpotReadingIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12" y2="18.01" />
    <path d="M8 6h8" />
    <path d="M8 10h8" />
    <path d="M8 14h5" />
  </svg>
)

// Styled typographic & vector badge for Webel (Govt of West Bengal Undertaking)
export const WebelBadge = () => (
  <div className="flex flex-col items-center justify-center p-4 border border-black/5 bg-white rounded-xl shadow-xs transition-all hover:border-primary/20 hover:shadow-md h-24 w-40">
    <div className="flex items-center gap-1">
      <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
      <span className="font-bold text-sm text-primary tracking-tight">webel</span>
    </div>
    <span className="text-[8px] text-muted-foreground text-center mt-1 uppercase font-semibold tracking-wider">Govt of West Bengal</span>
  </div>
)

// Styled vector badge for WBSEDCL (Electricity Distribution)
export const WbSedclBadge = () => (
  <div className="flex flex-col items-center justify-center p-4 border border-black/5 bg-white rounded-xl shadow-xs transition-all hover:border-primary/20 hover:shadow-md h-24 w-40">
    <div className="flex items-center gap-1">
      <svg className="w-5 h-5 text-secondary animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
      <span className="font-extrabold text-sm text-primary tracking-tight">WBSEDCL</span>
    </div>
    <span className="text-[8px] text-muted-foreground text-center mt-1 uppercase font-semibold tracking-wider">Electricity Govt Corp</span>
  </div>
)

// Styled vector badge for MAKAUT University
export const MakautBadge = () => (
  <div className="flex flex-col items-center justify-center p-4 border border-black/5 bg-white rounded-xl shadow-xs transition-all hover:border-primary/20 hover:shadow-md h-24 w-40">
    <div className="flex items-center gap-1">
      <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
      <span className="font-extrabold text-sm text-primary tracking-tight">MAKAUT</span>
    </div>
    <span className="text-[8px] text-muted-foreground text-center mt-1 uppercase font-semibold tracking-wider">State Tech University</span>
  </div>
)

// Styled vector badge for Schoolnet India
export const SchoolnetBadge = () => (
  <div className="flex flex-col items-center justify-center p-4 border border-black/5 bg-white rounded-xl shadow-xs transition-all hover:border-primary/20 hover:shadow-md h-24 w-40">
    <div className="flex items-center gap-1">
      <svg className="w-5 h-5 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
      <span className="font-bold text-sm text-primary tracking-tight">schoolnet</span>
    </div>
    <span className="text-[8px] text-muted-foreground text-center mt-1 uppercase font-semibold tracking-wider">Education Solutions</span>
  </div>
)

// Stylized HP Partner Badge
export const HpBadge = () => (
  <div className="flex flex-col items-center justify-center p-4 border border-black/5 bg-white rounded-xl shadow-xs transition-all hover:border-primary/20 hover:shadow-md h-24 w-40">
    <div className="flex items-center gap-1.5">
      <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center text-white font-extrabold text-xs">hp</div>
      <span className="font-bold text-sm text-primary tracking-tight">Partner</span>
    </div>
    <span className="text-[8px] text-muted-foreground text-center mt-1 uppercase font-semibold tracking-wider">IT Hardware OEM</span>
  </div>
)

// Stylized Vertiv Partner Badge
export const VertivBadge = () => (
  <div className="flex flex-col items-center justify-center p-4 border border-black/5 bg-white rounded-xl shadow-xs transition-all hover:border-primary/20 hover:shadow-md h-24 w-40">
    <div className="flex items-center gap-1">
      <svg className="w-5 h-5 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="9" y1="3" x2="9" y2="21" />
        <line x1="15" y1="3" x2="15" y2="21" />
      </svg>
      <span className="font-black text-sm text-primary tracking-tight">VERTIV</span>
    </div>
    <span className="text-[8px] text-muted-foreground text-center mt-1 uppercase font-semibold tracking-wider">Power & IT Infra Partner</span>
  </div>
)

// Technical circuit matrix SVG background layer
export const TechCircuitBg = () => (
  <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.06] select-none">
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
      
      {/* Circuit Nodes */}
      <circle cx="10%" cy="15%" r="4" fill="currentColor" />
      <circle cx="10%" cy="15%" r="8" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M 10% 15% L 15% 15% L 18% 20% L 25% 20%" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="25%" cy="20%" r="3" fill="currentColor" />
      
      <circle cx="85%" cy="30%" r="4" fill="currentColor" />
      <circle cx="85%" cy="30%" r="8" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M 85% 30% L 80% 30% L 77% 25% L 70% 25%" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="70%" cy="25%" r="3" fill="currentColor" />

      <circle cx="30%" cy="75%" r="4" fill="currentColor" />
      <path d="M 30% 75% L 35% 75% L 38% 80% L 45% 80%" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="45%" cy="80%" r="3" fill="currentColor" />

      <circle cx="75%" cy="85%" r="4" fill="currentColor" />
      <path d="M 75% 85% L 70% 85% L 67% 80% L 60% 80%" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="60%" cy="80%" r="3" fill="currentColor" />
    </svg>
  </div>
)

// Styled abstract wavy grid background overlay
export const AbstractWavesBg = () => (
  <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] select-none">
    <svg width="100%" height="100%" viewBox="0 0 1440 800" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 200 C 300 120, 600 300, 900 180 C 1200 60, 1350 150, 1440 120 L 1440 800 L 0 800 Z" fill="currentColor" />
      <path d="M 0 300 C 400 250, 700 400, 1000 280 C 1300 160, 1400 320, 1440 280 L 1440 800 L 0 800 Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M 0 450 C 300 420, 500 550, 800 440 C 1100 330, 1300 480, 1440 400" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
    </svg>
  </div>
)
