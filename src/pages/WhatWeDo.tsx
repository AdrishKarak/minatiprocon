import * as React from "react"
import { 
  Workflow, 
  Layers, 
  ArrowRight,
  GitBranch,
  Building,
  UserCheck,
  FileCheck
} from "lucide-react"
import { Button } from "@/components/ui/button"
import * as CustomSvgs from "@/components/CustomSvgs"

type CapabilityItem = {
  title: string
  subtitle: string
  desc: string
  points: string[]
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  image: string
}

export default function WhatWeDo() {
  const [activeCategory, setActiveCategory] = React.useState<"all" | "frontend" | "backend" | "infra" | "tools">("all")

  // Tech Stack Data
  const techStack = [
    { name: "React.js / Next.js", category: "frontend", icon: "⚛️", level: "Primary Stack" },
    { name: "TypeScript", category: "frontend", icon: "📘", level: "Primary Stack" },
    { name: "Tailwind CSS", category: "frontend", icon: "🎨", level: "Primary Stack" },
    { name: "Redux / Zustand", category: "frontend", icon: "📦", level: "Advanced State" },
    
    { name: "Node.js / Express", category: "backend", icon: "🟢", level: "API Backend" },
    { name: "Go (Golang)", category: "backend", icon: "🐹", level: "High-Perf Services" },
    { name: "Python / FastAPI", category: "backend", icon: "🐍", level: "Machine Learning" },
    { name: "GraphQL", category: "backend", icon: "🕸️", level: "Query API" },
    { name: "PostgreSQL / Redis", category: "backend", icon: "🗄️", level: "Database & Cache" },
    
    { name: "AWS (ECS/EKS/S3)", category: "infra", icon: "☁️", level: "Cloud Deploy" },
    { name: "Docker & Kubernetes", category: "infra", icon: "🐳", level: "Container Orch" },
    { name: "Terraform (IaC)", category: "infra", icon: "🏗️", level: "Infra as Code" },
    { name: "Google Cloud Platform", category: "infra", icon: "🟡", level: "Cloud Deploy" },
    
    { name: "GitHub Actions", category: "tools", icon: "⚙️", level: "CI/CD Pipeline" },
    { name: "Prometheus / Grafana", category: "tools", icon: "📈", level: "System Monitor" },
    { name: "Jest / Playwright", category: "tools", icon: "🧪", level: "Test Frameworks" },
    { name: "Sentry / OpenTelemetry", category: "tools", icon: "🎯", level: "Telemetry Audit" }
  ]

  const filteredTech = activeCategory === "all" 
    ? techStack 
    : techStack.filter(item => item.category === activeCategory)

  // 6 Services Detailed Scopes
  const capabilities: CapabilityItem[] = [
    {
      title: "Software & Web Development",
      subtitle: "Bespoke Portals & Mobile Apps",
      desc: "Our software engineering team designs, codes, and maintains responsive portals and mobile apps, with a focus on database optimization, secure authentication, and high availability.",
      points: [
        "Open Source Stacks: Node.js (TypeScript) and Go (Golang) for fast microservices.",
        "Mobile App Architectures: Native Android applications with local SQL databases and offline sync features.",
        "Microsoft Technologies: C#, ASP.NET MVC, Web API, and Microsoft SQL Server setups.",
        "System Rollout: School Management portal (Banglar Shiksha) handling 1.2 crore student records state-wide."
      ],
      icon: CustomSvgs.SoftwareIcon,
      image: "/softwarenweb-1.png"
    },
    {
      title: "IT Supplies & Maintenance",
      subtitle: "OEM Hardware Logistics & Lifecycle",
      desc: "Minati Procon manages logistics and procurement for government systems, supplying high-performance hardware backed by service SLAs.",
      points: [
        "Compute Hardware: Enterprise desktops, server racks, and computing peripherals.",
        "Imaging Tech: Flatbed scanners, high-speed document scanners, and thermal printing devices.",
        "Power & Reliability: Vertiv Uninterruptible Power Supplies (UPS) and line conditioners.",
        "SLA Maintenance: Periodic diagnostics, hardware replacements, and on-site repair services."
      ],
      icon: CustomSvgs.SuppliesIcon,
      image: "/itSupplies.png"
    },
    {
      title: "IT Networking Services",
      subtitle: "LAN, WAN & Training Lab Configs",
      desc: "We lay down secure physical network infrastructure, designing fiber lines, local switch configurations, and network firewalls to connect administration nodes.",
      points: [
        "Cabling Architectures: Category 6 (Cat6) cabling, fiber termination, and local switch setups.",
        "Institutional Training Labs: Complete physical lab configurations (on behalf of WTL) for school institutes.",
        "Network Security: Managed firewall layouts, WAN routing, and local network partitions.",
        "Physical Installations: Structured racks, network panels, and patch bays across district divisions."
      ],
      icon: CustomSvgs.NetworkIcon,
      image: "/network.png"
    },
    {
      title: "Human Resource Outsourcing",
      subtitle: "Outsourced Database & Support Teams",
      desc: "We organize technical staffing logistics, supplying government offices with vetted database administrators, system operators, and helpdesk personnel.",
      points: [
        "Staff Roles: Vetted data entry clerks, database administrators, and network troubleshooting technicians.",
        "Compliance & Vetting: Background inspections, credentials verification, and payroll setups.",
        "Operations Control: Structured helpdesk monitoring, personnel rotation, and duty logging.",
        "Wide Deployment: Powering data tasks across Rajasthan and West Bengal government offices."
      ],
      icon: CustomSvgs.HrIcon,
      image: "/humanresource.png"
    },
    {
      title: "Scanning & Digitization",
      subtitle: "High-Fidelity Archival & Legal Indexes",
      desc: "We manage high-speed scanning facilities, converting legacy paper filings, case books, and records into encrypted legal document archives.",
      points: [
        "Scan Criteria: High-resolution (300-600 DPI) scanning and OCR text extraction processing.",
        "Metadata Fields: Indexing documents by case number, year, petitioner, respondent, and judgment criteria.",
        "Archival Standard: Formatting scanned pages to legal-grade PDF/A files to ensure multi-decade readability.",
        "Judiciary Experience: Digitized millions of case files for High Court records and state offices."
      ],
      icon: CustomSvgs.DigitizationIcon,
      image: "/scanning.png"
    },
    {
      title: "Spot Meter Reading System",
      subtitle: "Mobile Billing Apps & Thermal Printing",
      desc: "We coordinate mobile utility billing operations, equipping field teams with custom Android tariff software, Bluetooth thermal printers, and remote database sync capabilities.",
      points: [
        "Equipment Dispatch: Rugged handheld Android terminals and wireless thermal receipt printers.",
        "Automated Apps: Dynamic tariff calculation engines, bill logging, and energy usage telemetry updates.",
        "Database Sync: Secure sync protocols uploading billing data to the central server via mobile networks.",
        "Deployment Reach: Utility billing support for West Bengal State Electricity Distribution Co. (WBSEDCL)."
      ],
      icon: CustomSvgs.SpotReadingIcon,
      image: "/spotfinder.png"
    }
  ]

  // e-Governance Project Timeline Steps
  const processSteps = [
    {
      num: "01",
      title: "Scoping & Directives",
      desc: "We analyze state government directives or corporate specs to design compliance outlines, data models, and hardware requisitions.",
      icon: Layers
    },
    {
      num: "02",
      title: "Procurement & Cabling",
      desc: "We source certified hardware from OEM partners (HP, Vertiv) and complete structured physical cabling and networking.",
      icon: Building
    },
    {
      num: "03",
      title: "Development & Setup",
      desc: "Our software engineers write Open Source/Microsoft codebases, while our field ops deploy IT Labs and Android devices.",
      icon: GitBranch
    },
    {
      num: "04",
      title: "Outsourcing & Support",
      desc: "We deploy trained personnel (manpower outsourcing) for data entry, database monitoring, and routine hardware servicing.",
      icon: UserCheck
    }
  ]

  const handleScrollToContact = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    } else {
      window.location.href = "/#contact"
    }
  }

  return (
    <div className="relative min-h-screen bg-grid-pattern w-full overflow-hidden text-foreground">
      {/* Background patterns */}
      <CustomSvgs.TechCircuitBg />

      {/* Header Section */}
      <section className="mx-auto max-w-7xl px-4 pt-20 pb-12 sm:px-6 lg:px-8 lg:pt-28">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-xs font-semibold text-secondary mb-4">
            <Workflow className="h-3.5 w-3.5" />
            Core Scope of Operations
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl text-left leading-tight">
            Our Capabilities &amp; <span className="text-gradient">Service Scope</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl text-left">
            From coding software applications to rolling out utility billing hardware and outsourcing skilled technicians, we support public-sector technology implementations.
          </p>
        </div>
      </section>

      {/* 6 Capabilities Deep-Dive */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {capabilities.map((cap, idx) => (
            <div key={idx} className="glassmorphism p-8 rounded-2xl border-black/5 bg-white shadow-sm flex flex-col justify-between hover:border-secondary/25 hover:shadow-md transition-all duration-300">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/20 text-secondary">
                    <cap.icon className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground border border-black/10 px-2 py-0.5 rounded bg-slate-50">
                    {cap.subtitle}
                  </span>
                </div>
                
                <h3 className="text-2xl font-extrabold text-foreground mb-3">{cap.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">{cap.desc}</p>
                
                <ul className="space-y-2.5 mb-6">
                  {cap.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2 text-xs text-foreground/80">
                      <FileCheck className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                      <span className="font-semibold">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="h-40 w-full overflow-hidden rounded-xl border border-black/5 bg-slate-100">
                <img src={cap.image} alt={cap.title} className="w-full h-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stepper Timeline: Governance Blueprint */}
      <section className="border-t border-black/5 bg-slate-50/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-secondary uppercase tracking-widest mb-2">Our Workflow</h2>
            <h3 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              The System Integration Blueprint
            </h3>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              We coordinate hardware supply, software engineering, and physical site technicians in four phased milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {processSteps.map((step) => (
              <div 
                key={step.num} 
                className="glassmorphism border border-black/5 p-6 rounded-xl flex flex-col justify-between hover:border-secondary/20 transition-all duration-300 group bg-white shadow-sm"
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-4xl font-extrabold text-black/5 group-hover:text-secondary/20 transition-colors">{step.num}</span>
                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-slate-50 border border-secondary/20 text-secondary">
                      <step.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-foreground mb-3">{step.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack filter matrix */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-5 space-y-6">
              <div className="border-l-2 border-secondary pl-6">
                <h2 className="text-xs font-bold text-secondary uppercase tracking-widest mb-1">Our Tools</h2>
                <h3 className="text-3xl font-extrabold text-foreground">Technology Matrix</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Minati Procon manages projects utilizing modern, reliable tech stacks. We select open source libraries and database configurations that provide high security, easy auditability, and speed.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  { label: "All Stack", value: "all" },
                  { label: "Frontend", value: "frontend" },
                  { label: "Backend", value: "backend" },
                  { label: "Infrastructure", value: "infra" },
                  { label: "Tools & Test", value: "tools" }
                ].map((tab) => (
                  <button
                    key={tab.value}
                    onClick={() => setActiveCategory(tab.value as any)}
                    className={`text-xs px-3 py-1.5 rounded-md border font-semibold transition-all cursor-pointer ${
                      activeCategory === tab.value
                        ? "bg-secondary text-white border-secondary shadow-sm"
                        : "bg-white text-muted-foreground border-black/10 hover:border-black/20 hover:text-foreground"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 border border-black/5 bg-slate-50/50 p-6 rounded-2xl">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[360px] overflow-y-auto pr-2">
                {filteredTech.map((tech) => (
                  <div 
                    key={tech.name} 
                    className="flex flex-col p-3 rounded-lg bg-white border border-black/5 hover:border-secondary/20 transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{tech.icon}</span>
                      <span className="text-xs font-semibold text-foreground group-hover:text-secondary transition-colors truncate">{tech.name}</span>
                    </div>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">{tech.level}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 bg-slate-50/50 border-t border-black/5">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="glassmorphism p-10 rounded-2xl relative overflow-hidden text-center border-black/5 bg-gradient-to-tr from-secondary/15 to-transparent">
            {/* Glow orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[200px] w-[200px] rounded-full bg-secondary/10 blur-[50px] pointer-events-none" />
            
            <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-4 relative z-10">
              Need a consultation for your department's e-Governance roadmap?
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xl mx-auto mb-8 relative z-10">
              Submit your scopes or hardware tenders. Our consulting architect will review your project parameters and schedule an NDA-friendly evaluation session.
            </p>
            <div className="flex justify-center relative z-10">
              <Button 
                onClick={handleScrollToContact}
                className="group bg-secondary hover:bg-secondary/95 text-white font-semibold flex items-center gap-2 cursor-pointer shadow-sm"
              >
                Connect with Consultants
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
