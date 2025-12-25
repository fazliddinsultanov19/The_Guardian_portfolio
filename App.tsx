
import React, { useState, useEffect, useRef } from 'react';
import { 
  Mail, 
  Phone, 
  Send, 
  Globe, 
  ArrowRight,
  Crosshair,
  Dribbble,
  Eye,
  Lock,
  Activity,
  Terminal,
  Cpu,
  ShieldCheck,
  Menu,
  X,
  Layers,
  Zap
} from 'lucide-react';
import { 
  EXPERIENCE, 
  DESIGN_TOOLS, 
  SOFT_SKILLS, 
  LANGUAGES, 
  PORTFOLIO_SOURCES,
  EDUCATION
} from './constants';
import SectionHeading from './components/SectionHeading';
import BatmanCowl from './components/BatmanCowl';
import HudFrame from './components/HudFrame';

const BrandIcons: Record<string, React.ReactNode> = {
  Pinterest: <Globe size={18} />,
  Behance: <Dribbble size={18} />,
  Telegram: <Send size={18} />
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [systemAccess, setSystemAccess] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const timer = setTimeout(() => {
      setSystemAccess(true);
    }, 4500);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            entry.target.classList.add('active');
            const reveals = entry.target.querySelectorAll('.reveal-up');
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('active'), i * 150);
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref as HTMLElement);
    });

    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timer);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className={`relative min-h-screen bg-[#000] text-[#fff] selection:bg-white selection:text-black font-satoshi overflow-x-hidden transition-opacity duration-1000 ${systemAccess ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Global Mouse Glow for non-hero sections */}
      <div className="global-mouse-glow" />

      {/* Tactical HUD Layers */}
      <div className="fixed inset-0 pointer-events-none z-[60]">
        <div className="absolute inset-6 border border-white/[0.03] pointer-events-none" />
        <div className="absolute top-10 left-10 w-4 h-4 border-t border-l border-white/20" />
        <div className="absolute top-10 right-10 w-4 h-4 border-t border-r border-white/20" />
        <div className="absolute bottom-10 left-10 w-4 h-4 border-b border-l border-white/20" />
        <div className="absolute bottom-10 right-10 w-4 h-4 border-b border-r border-white/20" />
      </div>

      {/* Access Granted Overlay */}
      <div className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black transition-all duration-1000 pointer-events-none ${systemAccess ? 'opacity-0 scale-110' : 'opacity-100'}`}>
         <div className="text-center space-y-4">
           <div className="font-mono text-[10px] tracking-[1em] text-white/40 uppercase mb-8 animate-pulse">Establishing Secure Uplink</div>
           <div className="font-space text-4xl md:text-6xl font-black uppercase tracking-tighter">Fazliddin_Access</div>
           <div className="font-mono text-[11px] tracking-[0.6em] text-white/60 pt-4 uppercase italic">Authorized Identity Confirmed</div>
         </div>
      </div>

      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-8 py-8 md:px-20 flex justify-between items-center backdrop-blur-md border-b border-white/[0.05]">
        <div 
          className="font-space font-bold text-2xl tracking-tighter cursor-pointer flex items-center gap-4 group" 
          onClick={() => scrollTo('hero')}
        >
          <div className="relative w-10 h-10 border border-white/20 flex items-center justify-center text-[12px] group-hover:bg-white group-hover:text-black transition-all duration-500">
             FS
          </div>
          <div className="hidden md:flex flex-col">
            <span className="tracking-[0.4em] font-mono text-[9px] text-white group-hover:tracking-[0.6em] transition-all uppercase leading-none mb-1">Sultanov_Archive</span>
            <span className="font-space text-[10px] opacity-20 uppercase font-black tracking-widest">Level_09_Access</span>
          </div>
        </div>
        
        <div className="flex items-center gap-12">
          <div className="hidden lg:flex gap-14 items-center">
            {['about', 'portfolio', 'skills'].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className={`font-mono text-[9px] uppercase tracking-[0.6em] transition-all duration-500 hover:text-white relative group ${
                  activeSection === item ? 'text-white' : 'text-white/20'
                }`}
              >
                {item}
                <div className={`absolute -bottom-3 left-0 h-[1px] bg-white transition-all duration-700 ${activeSection === item ? 'w-full' : 'w-0 group-hover:w-1/2'}`} />
              </button>
            ))}
          </div>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-3 border border-white/10 hover:border-white transition-all relative group flex items-center gap-4"
          >
            <span className="hidden md:block font-mono text-[9px] tracking-[0.4em] uppercase opacity-40 group-hover:opacity-100">Tactical_Menu</span>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Sidebar Tactical Menu */}
      <div className={`fixed inset-y-0 right-0 w-full md:w-[450px] bg-[#050505] border-l border-white/10 z-[150] transition-transform duration-700 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-12 h-full flex flex-col justify-between">
          <div className="space-y-16">
            <div className="flex justify-between items-center border-b border-white/10 pb-8">
              <span className="font-mono text-[10px] tracking-[0.8em] text-white/30 uppercase">Tactical_Navigation</span>
              <X className="cursor-pointer hover:text-white/50" onClick={() => setIsMenuOpen(false)} />
            </div>
            
            <div className="flex flex-col gap-8">
              {['hero', 'about', 'portfolio', 'skills', 'contact'].map((item, idx) => (
                <button 
                  key={item}
                  onClick={() => scrollTo(item)}
                  className="group flex items-end gap-6 text-left"
                >
                  <span className="font-mono text-[12px] text-white/20 mb-2">0{idx + 1}</span>
                  <span className="font-space text-5xl font-black uppercase tracking-tighter group-hover:tracking-widest transition-all duration-700">
                    {item}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="p-8 border border-white/5 bg-white/[0.02]">
              <div className="font-mono text-[9px] text-white/20 uppercase tracking-[0.5em] mb-4">Diagnostics_Output</div>
              <div className="space-y-2 font-mono text-[8px] text-white/40 uppercase tracking-widest">
                <div className="flex justify-between"><span>User_Status:</span> <span className="text-green-500">Fazliddin_Online</span></div>
                <div className="flex justify-between"><span>System:</span> <span>Sultanov_OS_5.0</span></div>
                <div className="flex justify-between"><span>Uplink:</span> <span>STABLE</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section with Pitch Black Spotlight Effect */}
      <section 
        id="hero" 
        ref={(el) => (sectionRefs.current['hero'] = el)}
        className="relative h-screen flex flex-col items-center justify-center px-6 overflow-hidden bg-black"
      >
        {/* Spotlight Overlay Layer (Pitch black with a radial hole) */}
        <div className="hero-spotlight-overlay" />

        <div className="z-30 text-center w-full max-w-7xl relative pointer-events-none">
          <div className="mb-8 reveal-up active scale-90 md:scale-100">
            <BatmanCowl mouseX={mousePos.x} mouseY={mousePos.y} />
          </div>

          <div className="space-y-6 reveal-up active" style={{ transitionDelay: '0.6s' }}>
            <div className="flex justify-center mb-4">
              <div className="px-6 py-2 border border-white/10 font-mono text-[9px] tracking-[0.8em] text-white/40 uppercase">
                Fazliddin_Access_Granted
              </div>
            </div>
            
            <h1 className="font-space text-[12vw] lg:text-[10vw] font-black tracking-tighter leading-[0.75] uppercase">
              <span className="block text-white">FAZLIDDIN</span>
              <span className="block text-white/10 italic">SULTANOV</span>
            </h1>
            
            <div className="flex flex-wrap items-center justify-center gap-12 font-mono text-[10px] tracking-[1.2em] uppercase text-white/20">
              <span className="hover:text-white transition-all cursor-crosshair">Visual Strategist</span>
              <div className="w-1 h-1 bg-white/20 rounded-full" />
              <span className="hover:text-white transition-all cursor-crosshair">Creative Thinker</span>
            </div>
          </div>
          
          <div className="mt-20 pointer-events-auto reveal-up active" style={{ transitionDelay: '1s' }}>
            <button 
              onClick={() => scrollTo('about')}
              className="group relative px-28 py-10 bg-white text-black font-mono text-[11px] font-black tracking-[1em] uppercase hover:tracking-[1.5em] transition-all duration-1000 overflow-hidden"
            >
              Analyze_System
              <div className="absolute inset-0 bg-black/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
            </button>
          </div>
        </div>

        {/* HUD Elements for Hero */}
        <div className="absolute bottom-20 left-20 z-30 hidden md:block">
           <div className="flex flex-col gap-4">
             <div className="flex items-center gap-4 font-mono text-[8px] tracking-[0.5em] text-white/20 uppercase">
               <Activity size={12} className="animate-pulse" /> Global_Surveillance
             </div>
             <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-white/40 animate-hud-scan" />
             </div>
           </div>
        </div>
      </section>

      {/* Content Body */}
      <main className="relative z-10 max-w-[1600px] mx-auto px-8 md:px-24 space-y-[45vh] pb-72">
        
        {/* About Section */}
        <section id="about" ref={(el) => (sectionRefs.current['about'] = el)} className="scroll-mt-32">
          <div className="grid lg:grid-cols-12 gap-24 items-start">
            <div className="lg:col-span-5 sticky top-40">
              <SectionHeading title="System Core" subtitle="FAZLIDDIN_LOGIC" />
              <div className="mt-12 space-y-10 font-mono text-[10px] text-white/20 uppercase tracking-[0.6em] leading-[2.8]">
                <div className="flex gap-6 items-center group">
                  <Layers size={14} className="opacity-20 group-hover:opacity-100 transition-opacity" />
                  <span className="group-hover:text-white transition-colors">Digital Architecture</span>
                </div>
                <div className="flex gap-6 items-center group">
                  <Zap size={14} className="opacity-20 group-hover:opacity-100 transition-opacity" />
                  <span className="group-hover:text-white transition-colors">Strategic Visuals</span>
                </div>
                <div className="flex gap-6 items-center group">
                  <Terminal size={14} className="opacity-20 group-hover:opacity-100 transition-opacity" />
                  <span className="group-hover:text-white transition-colors">Tactical Precision</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 pt-12">
              <div className="reveal-up space-y-16">
                <p className="font-space text-5xl md:text-8xl font-light leading-[1] text-white/90">
                  Engineering <br />
                  <span className="text-white font-black underline decoration-white/20 underline-offset-[20px]">Visual_Power</span>.
                </p>
                <div className="grid md:grid-cols-1 gap-14 font-mono text-[13px] text-white/40 leading-relaxed uppercase tracking-widest">
                  <p>
                    I am Fazliddin Sultanov. Not just a designer — a visual engineer. I don't follow trends; I build systems.
                  </p>
                  <p>
                    My background in Computer Engineering allows me to approach design with mathematical discipline and creative madness.
                  </p>
                  <p>
                    Everything I build is intentional. Every pixel has a purpose. Welcome to my archive.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" ref={(el) => (sectionRefs.current['portfolio'] = el)} className="scroll-mt-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12 border-b border-white/5 pb-16">
            <SectionHeading title="Archives" subtitle="PROJECT_DEPLOYMENTS" />
            <div className="flex flex-col items-end gap-3 font-mono text-[9px] text-white/10 uppercase tracking-[0.6em] mb-12">
               <div className="flex items-center gap-3">
                 <ShieldCheck size={14} className="text-blue-500" /> 
                 <span>SULTANOV_VAULT: SECURE</span>
               </div>
               <div className="flex gap-2 items-center">
                 <div className="w-32 h-[2px] bg-white/5 relative">
                   <div className="absolute inset-y-0 left-0 w-3/4 bg-white/20" />
                 </div>
                 <span>Sync_Active</span>
               </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {PORTFOLIO_SOURCES.map((source, idx) => (
              <a 
                key={idx} 
                href={source.url} 
                target="_blank" 
                className="group relative h-[650px] bg-[#050505] border border-white/[0.04] p-16 overflow-hidden flex flex-col justify-end hover:border-white/20 transition-all duration-1000 reveal-up"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                <div className="absolute top-12 right-12 z-20 opacity-0 group-hover:opacity-100 transition-all duration-1000">
                  <div className="w-20 h-20 border border-white/10 flex items-center justify-center scale-50 group-hover:scale-100 transition-transform">
                    <Crosshair size={24} className="text-white/20 animate-spin-slow" />
                  </div>
                </div>

                <div className="relative z-20 space-y-10">
                  <div className="flex items-center gap-6">
                    <div className="p-5 border border-white/10 bg-white/[0.01] group-hover:bg-white group-hover:text-black transition-all">
                      {BrandIcons[source.platform]}
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.8em] text-white/30 uppercase">{source.platform}</span>
                  </div>
                  
                  <h3 className="font-space text-5xl font-black uppercase tracking-tighter leading-none group-hover:tracking-widest transition-all duration-1000">
                    {source.title}
                  </h3>
                  
                  <p className="font-mono text-[11px] text-white/20 leading-relaxed uppercase opacity-0 group-hover:opacity-100 h-0 group-hover:h-auto transition-all duration-700">
                    {source.description}
                  </p>
                  
                  <div className="pt-10 border-t border-white/5 flex items-center gap-6 text-white font-mono text-[10px] uppercase tracking-[1em] opacity-30 group-hover:opacity-100 transition-all">
                    Link_Established <ArrowRight size={18} className="group-hover:translate-x-4 transition-transform" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Skills & Diagnostics */}
        <section id="skills" ref={(el) => (sectionRefs.current['skills'] = el)} className="scroll-mt-32">
          <div className="grid lg:grid-cols-2 gap-40">
            
            <div className="space-y-32 reveal-up">
              <SectionHeading title="Specs" subtitle="TECHNICAL_DIAGNOSTICS" />
              <div className="space-y-16">
                {DESIGN_TOOLS.map((skill, idx) => (
                  <div key={idx} className="group cursor-default">
                    <div className="flex justify-between items-end mb-8 font-mono text-[11px] uppercase tracking-[1em]">
                      <span className="text-white/30 group-hover:text-white transition-colors">{skill.name}</span>
                      <span className="text-white/10 tabular-nums">{skill.level}%</span>
                    </div>
                    <div className="h-px w-full bg-white/[0.05] relative overflow-hidden">
                      <div 
                        className="h-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.8)] transition-all duration-[3.5s] ease-out" 
                        style={{ width: activeSection === 'skills' ? `${skill.level}%` : '0%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-32 reveal-up">
              <SectionHeading title="History" subtitle="OPERATIONAL_LOG" />
              <div className="grid gap-12">
                {EXPERIENCE.map((exp, idx) => (
                  <HudFrame key={idx} className="p-14 border border-white/5 bg-white/[0.01] hover:bg-white/[0.05] transition-all duration-1000 group">
                    <div className="font-mono text-[10px] text-white/20 mb-8 tracking-[1em]">{exp.period}</div>
                    <h4 className="font-space text-3xl font-black uppercase tracking-tighter mb-6 group-hover:tracking-widest transition-all duration-700">{exp.role}</h4>
                    <p className="font-mono text-[11px] text-white/30 leading-relaxed uppercase">{exp.description}</p>
                  </HudFrame>
                ))}
              </div>
              
              <div className="pt-20 border-t border-white/5">
                <div className="font-mono text-[10px] tracking-[1em] text-white/20 uppercase mb-12">Neural_Assets [Languages]</div>
                <div className="grid gap-6">
                  {LANGUAGES.map((lang, idx) => (
                    <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-4 group">
                      <span className="font-space text-xl font-bold uppercase tracking-tight group-hover:tracking-[0.2em] transition-all duration-700">{lang.name}</span>
                      <span className="font-mono text-[10px] text-white/40 uppercase tracking-[0.4em]">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" ref={(el) => (sectionRefs.current['contact'] = el)} className="scroll-mt-32 pb-72">
          <div className="text-center space-y-32 reveal-up">
            <h2 className="font-space text-[14vw] font-black tracking-tighter leading-[0.7] uppercase">
              Initiate <br /> <span className="text-white/10 italic hover:text-white/30 transition-all duration-1000">Tactical_Link.</span>
            </h2>
            
            <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto pt-24 reveal-up">
               <a href="mailto:fazliddinsultanov19@gmail.com" className="group p-20 border border-white/5 bg-white/[0.01] hover:bg-white/[0.05] transition-all duration-1000">
                  <Terminal size={40} className="mx-auto mb-10 text-white/10 group-hover:text-white" />
                  <div className="font-mono text-[10px] text-white/20 uppercase tracking-[1em] mb-6">Secure_Comms</div>
                  <div className="font-space text-base font-bold truncate">fazliddinsultanov19@gmail.com</div>
               </a>
               <a href="https://t.me/fazliddin_designs" target="_blank" className="group p-20 border border-white/5 bg-white/[0.01] hover:bg-white/[0.05] transition-all duration-1000">
                  <Cpu size={40} className="mx-auto mb-10 text-white/10 group-hover:text-white" />
                  <div className="font-mono text-[10px] text-white/20 uppercase tracking-[1em] mb-6">Secure_Uplink</div>
                  <div className="font-space text-base font-bold">@im_fazliddin</div>
               </a>
               <a href="tel:+998938076886" className="group p-20 border border-white/5 bg-white/[0.01] hover:bg-white/[0.05] transition-all duration-1000">
                  <Phone size={40} className="mx-auto mb-10 text-white/10 group-hover:text-white" />
                  <div className="font-mono text-[10px] text-white/20 uppercase tracking-[1em] mb-6">Voice_Channel</div>
                  <div className="font-space text-base font-bold">+998 93 807 68 86</div>
               </a>
            </div>
          </div>
        </section>
      </main>

      {/* Cinematic Footer */}
      <footer className="px-12 md:px-24 py-32 border-t border-white/5 bg-black relative">
        <div className="flex flex-col md:flex-row justify-between items-center gap-16">
          <div className="font-space text-7xl font-black tracking-tighter group cursor-default">
            FS<span className="text-white/5 group-hover:text-white transition-all duration-1000">.CORE</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-16 font-mono text-[10px] text-white/5 uppercase tracking-[1.5em]">
             <span className="flex items-center gap-4 hover:text-white transition-colors cursor-crosshair"><Eye size={14} /> Active_Surveillance</span>
             <span className="hover:text-white transition-colors">Phase: SULTANOV_DEPLOYMENT</span>
             <span className="hover:text-white transition-colors">© 2024 FAZLIDDIN_ARCHIVE</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
