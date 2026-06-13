import * as React from "react"
import { Link } from "react-router-dom"
import { 
  ArrowRight, 
  Sparkles, 
  Send, 
  CheckCircle2, 
  Calendar,
  Award,
  Users2,
  Mail,
  MapPin,
  Clock,
  BookOpen,
  Database,
  ShieldCheck,
  Cpu,
  Activity,
  HardDrive
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

import * as CustomSvgs from "@/components/CustomSvgs"
import {
  InteractiveServerRack,
  InteractiveNetworkCloud,
  InteractiveTerminalWindow,
  InteractiveScannerDigitization,
  InteractiveSpotReader,
  InteractiveDatabaseGlobe,
  InteractiveCpuCore,
  InteractiveSecurityShield
} from "@/components/InteractiveHeroBg"

export default function Home() {
  // Contact Form States
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [company, setCompany] = React.useState("")
  const [serviceType, setServiceType] = React.useState("Software & Web Development")
  const [message, setMessage] = React.useState("")
  const [formState, setFormState] = React.useState<"idle" | "submitting" | "success">("idle")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormState("submitting")
    
    // Simulate API request
    setTimeout(() => {
      setFormState("success")
      setName("")
      setEmail("")
      setCompany("")
      setMessage("")
    }, 1500)
  }

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  const services = [
    {
      title: "Software & Web Development",
      desc: "Our engineering division designs secure portals and responsive applications. We build custom database schemas, API backends, and responsive UIs optimized for open-source and Microsoft environments.",
      image: "/softwarenweb-1.png",
      tag: "Software Engineering",
      features: ["Open Source Web Stack", "Android Application Development", "Microsoft .NET Architectures", "Custom Web & SMS Integrations"],
      IconComponent: CustomSvgs.SoftwareIcon
    },
    {
      title: "IT Supplies & Maintenance",
      desc: "Acting as a premium System Integrator, we coordinate with leading global OEMs to source, deploy, and maintain compute hardware, imaging scanners, thermal printers, and enterprise UPS setups.",
      image: "/itSupplies.png",
      tag: "Hardware Logistics",
      features: ["Desktop & Server Sourcing", "Printers & High-speed Scanners", "Vertiv UPS & Power Supply", "Lifecycle Maintenance SLAs"],
      IconComponent: CustomSvgs.SuppliesIcon
    },
    {
      title: "IT Networking Services",
      desc: "We build secure local networks, structural cabling, and firewall solutions, specializing in configuring physical computer labs and data lines for government institutes.",
      image: "/network.png",
      tag: "Infrastructure Integration",
      features: ["LAN / WAN Layout & Fiber", "Govt School IT Labs Setup", "Firewall & Switch Configuration", "Structural Rack Integrations"],
      IconComponent: CustomSvgs.NetworkIcon
    },
    {
      title: "Human Resource Outsourcing",
      desc: "We manage technical staffing logistics, supplying government offices with vetted database administrators, system operators, helpdesk personnel, and field technicians.",
      image: "/humanresource.png",
      tag: "Outsourcing & Staffing",
      features: ["Database & System Operators", "Network & Hardware Techs", "Vetting & Payroll Onboarding", "SLA-driven Staff Dispatch"],
      IconComponent: CustomSvgs.HrIcon
    },
    {
      title: "Scanning & Digitization",
      desc: "We run high-fidelity record scanning divisions, processing paper documents, mapping fields, generating metadata indexes, and storing archives in legal PDF/A structures.",
      image: "/scanning.png",
      tag: "Record Archiving",
      features: ["High-speed Document Scanning", "Metadata Field Indexing", "Court Records Archiving", "High-accuracy Data Validation"],
      IconComponent: CustomSvgs.DigitizationIcon
    },
    {
      title: "Spot Meter Reading System",
      desc: "We coordinate mobile utility billing workflows, equipping field teams with custom Android tariff software, Bluetooth thermal printers, and remote database sync capabilities.",
      image: "/spotfinder.png",
      tag: "Utility Billing Scopes",
      features: ["Manpower & Device Dispatch", "Custom Android Spot Apps", "Bluetooth Thermal Receipts", "Automated Tariff Calculations"],
      IconComponent: CustomSvgs.SpotReadingIcon
    }
  ]

  return (
    <div className="relative min-h-screen bg-grid-pattern w-full overflow-hidden text-foreground">
      {/* Decorative Technical Vector backgrounds */}
      <CustomSvgs.TechCircuitBg />

      {/* Hero Section */}
      <section 
        className="relative w-full overflow-hidden border-b border-black/5 bg-gradient-to-br from-slate-50 via-white to-slate-100/90 py-24 lg:py-36"
      >
        {/* Interactive Custom SVG elements serving as the Hero Background */}
        <InteractiveServerRack />
        <InteractiveNetworkCloud />
        <InteractiveTerminalWindow />
        <InteractiveScannerDigitization />
        <InteractiveSpotReader />
        
        {/* Additional SVGs positioned directly behind the text with lower base opacity */}
        <InteractiveDatabaseGlobe />
        <InteractiveCpuCore />
        <InteractiveSecurityShield />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pointer-events-none">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-secondary/30 bg-secondary/15 px-4 py-1.5 text-xs font-semibold text-secondary mb-6 animate-fade-in backdrop-blur-xs pointer-events-auto">
            <Sparkles className="h-3.5 w-3.5" />
            Nodal Technology Partners in e-Governance
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl md:text-7xl leading-[1.1] max-w-5xl mx-auto pointer-events-auto">
            Architecting <span className="text-secondary">digital systems</span> for public administration.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-semibold pointer-events-auto">
            Minati Procon designs, builds, and maintains custom software applications, school computer labs, records digitization portals, and utility spot billing systems on behalf of Webel and state departments.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4 pointer-events-auto">
            <Button 
              size="lg" 
              className="bg-secondary hover:bg-secondary/95 text-white font-semibold cursor-pointer shadow-md"
              render={<Link to="/what-we-do" />}
            >
              <span className="flex items-center gap-2">
                Our Capabilities
                <ArrowRight className="h-4 w-4" />
              </span>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              onClick={handleScrollToContact}
              className="border-black/15 bg-white/70 text-foreground hover:bg-white/90 hover:border-black/25 backdrop-blur-xs cursor-pointer animate-fade-in"
            >
              Consult an Expert
            </Button>
          </div>
        </div>
      </section>

      {/* Corporate Summary Section (Who We Are) */}
      <section className="relative py-20 bg-white border-b border-black/5">
        <CustomSvgs.AbstractWavesBg />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Context */}
            <div className="space-y-6">
              <div className="border-l-2 border-secondary pl-6">
                <h2 className="text-xs font-bold text-secondary uppercase tracking-widest mb-1">About Minati Procon</h2>
                <h3 className="text-3xl font-extrabold text-foreground tracking-tight">15+ Years of Reliable System Integration</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Formed on <strong>31st August, 2009</strong> in Kolkata, Minati Procon Private Limited has consistently delivered high-performance technology installations. We act as a trusted service implementation partner to <strong>Webel</strong> (West Bengal Electronics Industry Development Corporation) and various state ministries, helping bridge the gap between complex governance directives and functional technology interfaces.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our team provides a complete operational lifecycle: from coding secure databases and structuring school IT laboratories to digitizing court records and deploying utility billing operators. We are dedicated to transparency, extensive feedback loops, and robust quality control parameters.
              </p>
              
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="p-4 rounded-xl border border-black/5 bg-slate-50">
                  <div className="flex items-center gap-1.5 text-secondary mb-1">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm font-bold">15+ Years</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Industry Record</div>
                </div>
                <div className="p-4 rounded-xl border border-black/5 bg-slate-50">
                  <div className="flex items-center gap-1.5 text-secondary mb-1">
                    <Award className="h-4 w-4" />
                    <span className="text-sm font-bold">Webel</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Nodal Vendor</div>
                </div>
                <div className="p-4 rounded-xl border border-black/5 bg-slate-50">
                  <div className="flex items-center gap-1.5 text-secondary mb-1">
                    <Users2 className="h-4 w-4" />
                    <span className="text-sm font-bold">500+ Staff</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Field Workforce</div>
                </div>
              </div>
            </div>

            {/* Quality Initiatives Highlight */}
            <div className="p-8 rounded-2xl border border-black/5 bg-slate-50 flex flex-col gap-6 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 h-28 w-28 bg-secondary/5 rounded-full blur-2xl animate-pulse" />
              
              <h4 className="text-lg font-bold text-foreground">True Quality Initiatives</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Our projects succeed because we establish meticulous operational standards tailored to the unique security constraints of public-sector data.
              </p>

              <div className="space-y-4">
                {[
                  {
                    title: "Strict SLA Compliance",
                    desc: "We maintain clear operational milestones and hardware turnaround schedules aligned with HP and Vertiv partner guidelines.",
                    icon: ShieldCheck
                  },
                  {
                    title: "Data Integrity & Encryption",
                    desc: "Digitization records and database exchanges are fully encrypted, complying with national security and legal protocols.",
                    icon: Database
                  },
                  {
                    title: "Scalable Infrastructure Support",
                    desc: "Our open-source server architectures are designed to handle millions of statewide transaction updates daily.",
                    icon: Cpu
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-start border-t border-black/5 pt-3">
                    <div className="text-secondary shrink-0 mt-0.5">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-foreground mb-0.5">{item.title}</h5>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-slate-50/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-secondary uppercase tracking-widest mb-2">Operational Scopes</h2>
            <h3 className="text-3xl font-extrabold text-foreground sm:text-4xl">IT &amp; ITeS Service Portfolio</h3>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Minati Procon offers a diverse portfolio of custom development, physical network setups, and technical personnel outsourcing.
            </p>
          </div>

          {/* 6-Grid Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((svc, idx) => (
              <Card 
                key={idx} 
                className="glassmorphism border-black/5 hover:border-secondary/20 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-sm bg-white"
              >
                <div>
                  {/* Service Image */}
                  <div className="h-48 w-full overflow-hidden border-b border-black/5 relative bg-slate-100">
                    <img 
                      src={svc.image} 
                      alt={svc.title} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
                    />
                    <span className="absolute top-3 right-3 text-[10px] uppercase font-bold px-2 py-0.5 bg-secondary text-white rounded">
                      {svc.tag}
                    </span>
                  </div>

                  {/* Header & Custom Icon */}
                  <CardHeader className="p-6 pb-2">
                    <div className="flex justify-between items-start mb-3">
                      <div className="p-2 rounded-lg bg-secondary/10 border border-secondary/20 text-secondary">
                        <svc.IconComponent className="h-5 w-5" />
                      </div>
                    </div>
                    <CardTitle className="text-lg text-foreground font-extrabold leading-snug">{svc.title}</CardTitle>
                  </CardHeader>
                  
                  {/* Content */}
                  <CardContent className="px-6 pb-2 space-y-4">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {svc.desc}
                    </p>
                    <div className="space-y-1 pt-1">
                      {svc.features.map((feat) => (
                        <div key={feat} className="flex items-center gap-1.5 text-[11px] text-foreground/80 font-medium">
                          <div className="h-1 w-1 rounded-full bg-secondary" />
                          {feat}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </div>

                <CardFooter className="px-6 pb-6 pt-4">
                  <Button 
                    variant="link" 
                    className="p-0 text-xs text-secondary hover:text-secondary/80 font-bold flex items-center gap-1 cursor-pointer"
                    render={<Link to="/what-we-do" />}
                  >
                    <span className="flex items-center gap-1">
                      Detailed Capabilities <ArrowRight className="h-3 w-3" />
                    </span>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Case Studies / Gov Implementations */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <h2 className="text-xs font-bold text-secondary uppercase tracking-widest mb-2">e-Governance Milestones</h2>
              <h3 className="text-3xl font-extrabold text-foreground sm:text-4xl">Nodal Deployments &amp; Case Studies</h3>
            </div>
            <Button 
              variant="outline" 
              className="border-black/10 hover:bg-slate-50 text-foreground cursor-pointer font-semibold"
              render={<Link to="/what-we-do" />}
            >
              <span className="flex items-center gap-2">
                Capabilities Matrix <ArrowRight className="h-4 w-4" />
              </span>
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Banglar Shiksha */}
            <div className="group border border-black/5 rounded-2xl p-8 bg-slate-50/50 hover:border-secondary/20 transition-all flex flex-col justify-between h-full hover:shadow-md">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <span className="text-[9px] font-bold uppercase px-2 py-0.5 bg-primary/10 text-primary border border-primary/20 rounded">Banglar Shiksha</span>
                </div>
                <h4 className="text-xl font-extrabold text-foreground group-hover:text-secondary transition-colors mb-3">School Management Portal</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  We engineered the core student-teacher registration schemas, administrative statistics, and reporting modules for West Bengal's flagship **Banglar Shiksha** education portal. Handled data logistics across Rajasthan/West Bengal.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6 border-t border-black/5 pt-4">
                  <div>
                    <div className="text-sm font-black text-foreground">12M+</div>
                    <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">Students Tracked</div>
                  </div>
                  <div>
                    <div className="text-sm font-black text-foreground">100K+</div>
                    <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">Schools Managed</div>
                  </div>
                </div>
              </div>
              <Button 
                variant="link" 
                className="p-0 text-xs text-secondary hover:text-secondary/80 font-bold self-start flex items-center gap-1 cursor-pointer"
                render={<Link to="/what-we-do" />}
              >
                <span className="flex items-center gap-1">
                  Read Case Study <ArrowRight className="h-3 w-3" />
                </span>
              </Button>
            </div>

            {/* WBSEDCL Spot Billing */}
            <div className="group border border-black/5 rounded-2xl p-8 bg-slate-50/50 hover:border-secondary/20 transition-all flex flex-col justify-between h-full hover:shadow-md">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                    <Activity className="h-5 w-5" />
                  </div>
                  <span className="text-[9px] font-bold uppercase px-2 py-0.5 bg-primary/10 text-primary border border-primary/20 rounded">WBSEDCL</span>
                </div>
                <h4 className="text-xl font-extrabold text-foreground group-hover:text-secondary transition-colors mb-3">Spot Billing System</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  We deploy billing technicians, robust Android tablets, and Bluetooth thermal printer devices to handle field collection and spot tariff calculations across major electricity distribution circles.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6 border-t border-black/5 pt-4">
                  <div>
                    <div className="text-sm font-black text-foreground">1.5M+</div>
                    <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">Bills Monthly</div>
                  </div>
                  <div>
                    <div className="text-sm font-black text-foreground">500+</div>
                    <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">Field Terminals</div>
                  </div>
                </div>
              </div>
              <Button 
                variant="link" 
                className="p-0 text-xs text-secondary hover:text-secondary/80 font-bold self-start flex items-center gap-1 cursor-pointer"
                render={<Link to="/what-we-do" />}
              >
                <span className="flex items-center gap-1">
                  Read Case Study <ArrowRight className="h-3 w-3" />
                </span>
              </Button>
            </div>

            {/* High Court Scanning */}
            <div className="group border border-black/5 rounded-2xl p-8 bg-slate-50/50 hover:border-secondary/20 transition-all flex flex-col justify-between h-full hover:shadow-md">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                    <HardDrive className="h-5 w-5" />
                  </div>
                  <span className="text-[9px] font-bold uppercase px-2 py-0.5 bg-primary/10 text-primary border border-primary/20 rounded">Judiciary</span>
                </div>
                <h4 className="text-xl font-extrabold text-foreground group-hover:text-secondary transition-colors mb-3">High Court Digitization</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  We process, index, scan, and archive legacy court documents. Legacy paper records are safely indexed by case details, metadata tags, and judgment criteria into legal archival structures.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6 border-t border-black/5 pt-4">
                  <div>
                    <div className="text-sm font-black text-foreground">20M+</div>
                    <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">Pages Archived</div>
                  </div>
                  <div>
                    <div className="text-sm font-black text-foreground">99.9%</div>
                    <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">Index Accuracy</div>
                  </div>
                </div>
              </div>
              <Button 
                variant="link" 
                className="p-0 text-xs text-secondary hover:text-secondary/80 font-bold self-start flex items-center gap-1 cursor-pointer"
                render={<Link to="/what-we-do" />}
              >
                <span className="flex items-center gap-1">
                  Read Case Study <ArrowRight className="h-3 w-3" />
                </span>
              </Button>
            </div>

          </div>
        </div>
      </section>

      {/* Clients & Partners Section */}
      <section className="py-20 bg-slate-50/50 border-t border-b border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-secondary uppercase tracking-widest mb-2">Our Ecosystem</h2>
            <h3 className="text-3xl font-extrabold text-foreground sm:text-4xl">Clients &amp; Partners We Work With</h3>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              We collaborate with public sector organizations, government undertakings, and global IT suppliers to deliver dependable projects.
            </p>
          </div>

          <div className="space-y-12">
            {/* Government Clients */}
            <div>
              <h4 className="text-center text-xs font-bold text-muted-foreground uppercase tracking-widest mb-8">Valued Clients</h4>
              <div className="flex flex-wrap justify-center items-center gap-8">
                {/* Webel */}
                <div className="flex flex-col items-center justify-center p-6 border border-black/5 bg-white rounded-2xl transition-all hover:border-secondary/35 hover:-translate-y-1 h-36 w-60 group">
                  <img src="/west_bengal_electronics_industry_development_corporation_limited_logo(webel).jpeg" alt="Webel Logo" className="h-20 w-auto object-contain mb-2 transition-all duration-300" />
                  <span className="text-[10px] text-muted-foreground text-center font-bold uppercase tracking-wider">Webel (WTL)</span>
                </div>
                {/* WBSEDCL */}
                <div className="flex flex-col items-center justify-center p-6 border border-black/5 bg-white rounded-2xl transition-all hover:border-secondary/35 hover:-translate-y-1 h-36 w-60 group">
                  <img src="/wbsedcl.png" alt="WBSEDCL Logo" className="h-16 w-auto object-contain mb-2 transition-all duration-300" />
                  <span className="text-[10px] text-muted-foreground text-center font-bold uppercase tracking-wider">WBSEDCL</span>
                </div>
                {/* MAKAUT */}
                <div className="flex flex-col items-center justify-center p-6 border border-black/5 bg-white rounded-2xl transition-all hover:border-secondary/35 hover:-translate-y-1 h-36 w-60 group">
                  <img src="/Maulana_Abul_Kalam_Azad_University_of_Technology_Logo(Makaut).svg" alt="MAKAUT Logo" className="h-20 w-auto object-contain mb-2 transition-all duration-300" />
                  <span className="text-[10px] text-muted-foreground text-center font-bold uppercase tracking-wider">MAKAUT University</span>
                </div>
                {/* Schoolnet */}
                <div className="flex flex-col items-center justify-center p-6 border border-black/5 bg-white rounded-2xl transition-all hover:border-secondary/35 hover:-translate-y-1 h-36 w-60 group">
                  <img src="/schoolnet_india_limited_logo.jpeg" alt="Schoolnet Logo" className="h-16 w-auto object-contain mb-2 transition-all duration-300" />
                  <span className="text-[10px] text-muted-foreground text-center font-bold uppercase tracking-wider">Schoolnet India</span>
                </div>
              </div>
            </div>

            {/* Hardware Partners */}
            <div>
              <h4 className="text-center text-xs font-bold text-muted-foreground uppercase tracking-widest mb-8">OEM &amp; Technology Partners</h4>
              <div className="flex flex-wrap justify-center items-center gap-8">
                {/* HP */}
                <div className="flex flex-col items-center justify-center p-6 border border-black/5 bg-white rounded-2xl transition-all hover:border-secondary/35 hover:-translate-y-1 h-36 w-60 group">
                  <img src="/hp.png" alt="HP Logo" className="h-16 w-auto object-contain mb-2 transition-all duration-300" />
                  <span className="text-[10px] text-muted-foreground text-center font-bold uppercase tracking-wider">HP Partner</span>
                </div>
                {/* Vertiv */}
                <div className="flex flex-col items-center justify-center p-6 border border-black/5 bg-white rounded-2xl transition-all hover:border-secondary/35 hover:-translate-y-1 h-36 w-60 group">
                  <img src="/vertib.png" alt="Vertiv Logo" className="h-16 w-auto object-contain mb-2 transition-all duration-300" />
                  <span className="text-[10px] text-muted-foreground text-center font-bold uppercase tracking-wider">Vertiv Partner</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Info Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="border-l-2 border-secondary pl-6">
                <h2 className="text-xs font-bold text-secondary uppercase tracking-widest mb-1">Onboarding</h2>
                <h3 className="text-3xl font-extrabold text-foreground tracking-tight">Let's Discuss Your Project</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Whether you need custom software, structured server cabling, record digitization, or government technical manpower outsourcing, our team is ready to deliver.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg border border-black/5 bg-slate-50 flex items-center justify-center text-secondary shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground uppercase tracking-widest mb-1">Our Address</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed font-semibold">
                      Minati Procon Private Limited, EA-1/9 (Gr. Floor), Baguiati, Kolkata-700059
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg border border-black/5 bg-slate-50 flex items-center justify-center text-secondary shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground uppercase tracking-widest mb-1">Email Inquiry</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed font-semibold">
                      admin@minatiprocon.in
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg border border-black/5 bg-slate-50 flex items-center justify-center text-secondary shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground uppercase tracking-widest mb-1">Consultation hours</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed font-semibold">
                      Monday - Friday: 10:00 AM - 6:00 PM (IST)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Form */}
            <div className="lg:col-span-7">
              {formState === "success" ? (
                <div className="glassmorphism p-8 rounded-xl text-center border-secondary/30 bg-white shadow-md animate-fade-in">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10 border border-secondary/20 mb-6 text-secondary">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Message Transmitted!</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto mb-6">
                    Your request has been logged. An engineering associate from Minati Procon will follow up at your work email.
                  </p>
                  <Button 
                    variant="outline" 
                    onClick={() => setFormState("idle")}
                    className="border-black/10 hover:bg-slate-50 text-foreground cursor-pointer"
                  >
                    Send Another Request
                  </Button>
                </div>
              ) : (
                <Card className="glassmorphism border-black/5 shadow-xl bg-white">
                  <form onSubmit={handleSubmit}>
                    <CardHeader>
                      <CardTitle className="text-foreground">Project Scoping Inquiry</CardTitle>
                      <CardDescription className="text-muted-foreground">
                        Fill in your parameters and we will outline a deployment roadmap.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-xs text-muted-foreground font-semibold">Contact Person</Label>
                          <Input
                            id="name"
                            required
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            disabled={formState === "submitting"}
                            className="bg-white border-black/10 focus-visible:ring-1 focus-visible:ring-secondary focus-visible:border-secondary text-foreground font-semibold"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-xs text-muted-foreground font-semibold">Business Email</Label>
                          <Input
                            id="email"
                            type="email"
                            required
                            placeholder="john@organization.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={formState === "submitting"}
                            className="bg-white border-black/10 focus-visible:ring-1 focus-visible:ring-secondary focus-visible:border-secondary text-foreground font-semibold"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="company" className="text-xs text-muted-foreground font-semibold">Government / Private Org</Label>
                          <Input
                            id="company"
                            required
                            placeholder="Department Name"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            disabled={formState === "submitting"}
                            className="bg-white border-black/10 focus-visible:ring-1 focus-visible:ring-secondary focus-visible:border-secondary text-foreground font-semibold"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="serviceType" className="text-xs text-muted-foreground font-semibold">Scope Focus</Label>
                          <select
                            id="serviceType"
                            value={serviceType}
                            onChange={(e) => setServiceType(e.target.value)}
                            disabled={formState === "submitting"}
                            className="flex h-8 w-full rounded-md border border-black/10 bg-white px-3 py-1 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-secondary disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <option value="Software & Web Development">Software & Web Development</option>
                            <option value="IT Supplies & Maintenance">IT Supplies & Maintenance</option>
                            <option value="IT Networking">IT Networking Services</option>
                            <option value="Human Resource Outsourcing">Human Resource Outsourcing</option>
                            <option value="Scanning/Digitization">Scanning & Digitization</option>
                            <option value="Spot Meter Reading System">Spot Meter Reading System</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-xs text-muted-foreground font-semibold">Inquiry Summary</Label>
                        <Textarea
                          id="message"
                          required
                          placeholder="Provide target parameters, physical location, volumes, or technical challenges..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          disabled={formState === "submitting"}
                          className="min-h-[120px] bg-white border-black/10 focus-visible:ring-1 focus-visible:ring-secondary focus-visible:border-secondary text-foreground font-semibold"
                        />
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        type="submit" 
                        disabled={formState === "submitting"}
                        className="w-full flex items-center justify-center gap-2 bg-secondary hover:bg-secondary/90 text-white font-semibold cursor-pointer shadow-sm"
                      >
                        {formState === "submitting" ? (
                          <>
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                            Transmitting Scoping Parameters...
                          </>
                        ) : (
                          <>
                            Submit Scoping Inquiry
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </CardFooter>
                  </form>
                </Card>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
