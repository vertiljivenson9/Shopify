import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, ArrowRight, CheckCircle, Zap, FileText, Send, TrendingUp, Star, ChevronRight, Clock, DollarSign, Users, Check, Sparkles } from 'lucide-react'
import Logo from '../components/Logo'

/* ─── Helpers ─── */
function useInView(threshold = 0.15) {
  const [ref, setRef] = useState(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!ref) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    obs.observe(ref)
    return () => obs.disconnect()
  }, [ref, threshold])
  return [setRef, inView]
}

/* ─── Navbar ─── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-sm shadow-surface-200/50 py-3' : 'py-5 bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-1">
          {['Funciones','Precios','Casos de uso'].map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(' ','-')}`} className="btn-ghost text-sm">{l}</a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <Link to="/dashboard" className="btn-ghost text-sm">Iniciar sesión</Link>
          <Link to="/dashboard" className="btn-primary py-2 text-sm">
            Prueba gratis <ArrowRight size={15}/>
          </Link>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X size={22}/> : <Menu size={22}/>}
        </button>
      </div>
      {open && (
        <div className="md:hidden glass border-t border-surface-100 px-4 py-4 flex flex-col gap-3">
          {['Funciones','Precios','Casos de uso'].map(l => (
            <a key={l} href="#" className="text-surface-700 font-medium py-1">{l}</a>
          ))}
          <hr className="border-surface-200"/>
          <Link to="/dashboard" className="btn-primary justify-center">Prueba gratis →</Link>
        </div>
      )}
    </header>
  )
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-mesh">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e4e4e708_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e708_1px,transparent_1px)] bg-[size:48px_48px]" />
      {/* Glow circles */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-brand-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-accent-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 text-brand-700 px-4 py-1.5 rounded-full text-sm font-medium mb-8 animate-fade-in">
          <Sparkles size={14} className="text-brand-500"/>
          Nueva forma de cerrar propuestas — sin fricciones
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-surface-900 leading-[1.05] tracking-tight mb-6 animate-fade-up">
          Tus propuestas,<br/>
          <span className="text-gradient">aprobadas en minutos</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-surface-500 font-normal max-w-2xl mx-auto leading-relaxed mb-10 animate-fade-up animate-delay-100">
          Crea propuestas profesionales, envíalas con un link y que tu cliente las <strong className="text-surface-700 font-semibold">apruebe y firme desde su celular</strong>. Sin emails, sin PDFs, sin espera.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-up animate-delay-200">
          <Link to="/dashboard" className="btn-primary text-base px-8 py-4">
            Crear mi primera propuesta <ArrowRight size={18}/>
          </Link>
          <Link to="/proposal/demo" className="btn-secondary text-base px-8 py-4">
            <FileText size={18}/> Ver ejemplo real
          </Link>
        </div>

        {/* Social proof bar */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-surface-400 animate-fade-up animate-delay-300">
          <span className="flex items-center gap-1.5"><Check size={14} className="text-accent-500"/>Sin tarjeta de crédito</span>
          <span className="w-1 h-1 bg-surface-300 rounded-full hidden sm:block"/>
          <span className="flex items-center gap-1.5"><Check size={14} className="text-accent-500"/>Lista en 2 minutos</span>
          <span className="w-1 h-1 bg-surface-300 rounded-full hidden sm:block"/>
          <span className="flex items-center gap-1.5"><Check size={14} className="text-accent-500"/>+2,400 freelancers activos</span>
        </div>

        {/* Hero image / mockup */}
        <div className="mt-20 relative animate-fade-up animate-delay-400">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white pointer-events-none z-10" style={{top: '70%'}}/>
          <div className="glass rounded-2xl shadow-2xl shadow-brand-600/10 border border-surface-200 overflow-hidden max-w-4xl mx-auto">
            <AppMockup />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── App Mockup (Hero) ─── */
function AppMockup() {
  return (
    <div className="bg-surface-50 text-left">
      {/* Top bar */}
      <div className="bg-white border-b border-surface-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 bg-red-400 rounded-full"/>
            <div className="w-3 h-3 bg-yellow-400 rounded-full"/>
            <div className="w-3 h-3 bg-green-400 rounded-full"/>
          </div>
          <span className="text-xs text-surface-400 font-mono ml-2">propify.app/p/brand-identity-mx</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs bg-accent-500/10 text-accent-600 px-2 py-0.5 rounded-full font-medium">● Activa</span>
        </div>
      </div>
      {/* Proposal content preview */}
      <div className="grid grid-cols-3 min-h-[320px]">
        {/* Sidebar */}
        <div className="bg-white border-r border-surface-100 p-5 space-y-4">
          <div>
            <p className="text-xs text-surface-400 font-medium uppercase tracking-wider mb-3">Mis Propuestas</p>
            {[
              { name:'Brand Identity — Zara MX', status:'Aprobada', color:'bg-accent-500' },
              { name:'Web App — FinTech Startup', status:'Vista', color:'bg-yellow-400' },
              { name:'E-commerce — ModaLocal', status:'Enviada', color:'bg-brand-400' },
              { name:'Logo Pack — CaféHaus', status:'Borrador', color:'bg-surface-300' },
            ].map((p,i) => (
              <div key={i} className={`p-3 rounded-lg mb-1.5 cursor-pointer transition-colors ${i===0 ? 'bg-brand-50 border border-brand-100' : 'hover:bg-surface-50'}`}>
                <p className={`text-xs font-semibold truncate ${i===0 ? 'text-brand-700':'text-surface-700'}`}>{p.name}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${p.color}`}/>
                  <span className="text-xs text-surface-400">{p.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Main area */}
        <div className="col-span-2 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold text-surface-900 text-lg">Brand Identity — Zara MX</h3>
              <p className="text-sm text-surface-400">Para: Ana García · Enviada el 7 mar 2026</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-extrabold text-surface-900">$4,500</p>
              <p className="text-xs text-surface-400">USD · Precio total</p>
            </div>
          </div>
          {/* Progress */}
          <div className="flex items-center gap-2 mb-5">
            {['Enviada','Vista','Aprobada','Firmada'].map((s,i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${i <= 2 ? 'bg-accent-500 text-white' : 'bg-surface-100 text-surface-400'}`}>
                  {i<=2 && <Check size={10}/>} {s}
                </div>
                {i < 3 && <div className={`w-5 h-0.5 ${i < 2 ? 'bg-accent-400' : 'bg-surface-200'}`}/>}
              </div>
            ))}
          </div>
          {/* Services */}
          <div className="space-y-2">
            {[
              { item:'Investigación de marca + estrategia', price:'$800'},
              { item:'Logotipo (3 conceptos + revisiones)', price:'$1,500'},
              { item:'Manual de identidad visual', price:'$1,200'},
              { item:'Pack de aplicaciones (social, papelería)', price:'$1,000'},
            ].map((s,i) => (
              <div key={i} className="flex justify-between items-center py-2 px-3 bg-white rounded-lg border border-surface-100">
                <span className="text-sm text-surface-700">{s.item}</span>
                <span className="text-sm font-semibold text-surface-900">{s.price}</span>
              </div>
            ))}
          </div>
          {/* Approval badge */}
          <div className="mt-4 flex items-center gap-3 bg-accent-500/8 border border-accent-500/20 rounded-xl p-3">
            <CheckCircle size={20} className="text-accent-500 flex-shrink-0"/>
            <div>
              <p className="text-sm font-semibold text-accent-700">¡Propuesta aprobada!</p>
              <p className="text-xs text-surface-400">Ana García firmó el 7 mar · 14:32 · Ciudad de México</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Problem section ─── */
function ProblemSection() {
  const [ref, inView] = useInView()
  return (
    <section ref={ref} className="py-24 bg-surface-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="relative max-w-6xl mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="section-label text-brand-400 mb-4 block">El problema real</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Estás perdiendo clientes<br/>
            <span className="text-gradient-white">antes de la primera reunión</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon:'📄', title:'PDFs que nadie abre', desc:'Tu propuesta llega enterrada en un email entre 50 más. El cliente la descarga, la olvida, y contrata a otro.', delay:0 },
            { icon:'⏱️', title:'3 días para una respuesta', desc:'Email va, email viene. "¿Lo viste?" "¿Tienes dudas?" Mientras tanto, tu competencia ya cerró el trato.', delay:150 },
            { icon:'🤷', title:'Sin saber si la leyeron', desc:'Mandas la propuesta al vacío. No sabes si la abrieron, cuánto tiempo la vieron, ni en qué se atascaron.', delay:300 },
          ].map((p,i) => (
            <div key={i} className={`glass-dark rounded-2xl p-6 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${p.delay}ms` }}>
              <div className="text-4xl mb-4">{p.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
              <p className="text-surface-400 leading-relaxed text-sm">{p.desc}</p>
            </div>
          ))}
        </div>
        <div className={`mt-12 text-center transition-all duration-700 delay-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-block bg-brand-600/10 border border-brand-500/30 rounded-2xl px-8 py-5">
            <p className="text-brand-300 text-lg font-semibold">El freelancer promedio pierde <span className="text-white font-extrabold text-2xl">40%</span> de sus propuestas</p>
            <p className="text-surface-500 text-sm mt-1">…no porque su trabajo sea malo, sino porque su proceso es lento y amateur.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── How it works ─── */
function HowItWorks() {
  const [ref, inView] = useInView()
  const steps = [
    { n:'1', title:'Crea tu propuesta', desc:'Elige una plantilla, agrega tus servicios, precios y tu propuesta de valor. Listo en menos de 5 minutos.', img:'✍️' },
    { n:'2', title:'Comparte el link', desc:'Un link único para tu cliente. Sin descarga, sin login, se ve perfecto en cualquier dispositivo.', img:'🔗' },
    { n:'3', title:'Cliente aprueba y firma', desc:'Tu cliente lee, hace preguntas inline y firma digitalmente con un clic. Tú recibes la notificación en segundos.', img:'✅' },
    { n:'4', title:'Cobra y empieza', desc:'Conecta tu link de pago (Stripe, PayPal, transferencia) y recibe el adelanto antes de arrancar.', img:'💸' },
  ]
  return (
    <section ref={ref} id="funciones" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="section-label mb-4 block">¿Cómo funciona?</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-surface-900 leading-tight">
            De borrador a <span className="text-gradient">trato cerrado</span><br/>en 4 pasos
          </h2>
        </div>
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-brand-200 via-brand-400 to-accent-500" />
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((s,i) => (
              <div key={i} className={`text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i*120}ms` }}>
                <div className="relative inline-flex items-center justify-center w-16 h-16 bg-white border-2 border-brand-200 rounded-2xl mb-5 shadow-sm shadow-brand-100 text-3xl mx-auto">
                  {s.img}
                  <div className="absolute -top-3 -right-3 w-6 h-6 bg-brand-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {s.n}
                  </div>
                </div>
                <h3 className="font-bold text-surface-900 mb-2 text-lg">{s.title}</h3>
                <p className="text-surface-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Features grid ─── */
function Features() {
  const [ref, inView] = useInView()
  const features = [
    { icon:<FileText size={22} className="text-brand-500"/>, title:'Plantillas profesionales', desc:'Diseñadas por expertos en ventas. Desde branding hasta desarrollo de software.', badge:null },
    { icon:<Send size={22} className="text-brand-500"/>, title:'Firma digital incluida', desc:'Con validez legal. El cliente firma en segundos desde su celular.', badge:'Nuevo' },
    { icon:<TrendingUp size={22} className="text-brand-500"/>, title:'Analytics en tiempo real', desc:'Sabe exactamente cuándo abrieron tu propuesta y cuánto tiempo la leyeron.', badge:null },
    { icon:<Zap size={22} className="text-brand-500"/>, title:'Versiones y revisiones', desc:'¿El cliente pide cambios? Actualiza sin reenviar. El link siempre muestra la última versión.', badge:null },
    { icon:<DollarSign size={22} className="text-brand-500"/>, title:'Acepta pagos integrados', desc:'Conecta Stripe o PayPal. El cliente aprueba y paga en el mismo flujo.', badge:'Pronto' },
    { icon:<Users size={22} className="text-brand-500"/>, title:'Multi-proyecto', desc:'Gestiona todas tus propuestas activas desde un dashboard limpio y sin ruido.', badge:null },
  ]
  return (
    <section ref={ref} className="py-24 bg-surface-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="section-label mb-4 block">Funciones</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-surface-900">
            Todo lo que necesitas.<br/><span className="text-gradient">Nada que no uses.</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f,i) => (
            <div key={i} className={`bg-white rounded-2xl p-6 border border-surface-200 card-hover transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i*80}ms` }}>
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 bg-brand-50 rounded-xl flex items-center justify-center">
                  {f.icon}
                </div>
                {f.badge && (
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${f.badge==='Nuevo' ? 'bg-accent-500/10 text-accent-600' : 'bg-brand-50 text-brand-500'}`}>
                    {f.badge}
                  </span>
                )}
              </div>
              <h3 className="font-bold text-surface-900 mb-2">{f.title}</h3>
              <p className="text-surface-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Social Proof ─── */
function Testimonials() {
  const [ref, inView] = useInView()
  const testimonials = [
    { name:'Carlos Mendoza', role:'Diseñador freelance · CDMX', avatar:'CM', stars:5, text:'Antes tardaba 2 días en armar una propuesta en PDF. Ahora la tengo lista en 20 minutos y el cliente la aprueba el mismo día. Cerré 3 proyectos en mi primera semana.' },
    { name:'Laura Reyes', role:'Agencia de marketing · Monterrey', avatar:'LR', stars:5, text:'El analytics cambió todo. Sé exactamente cuándo leer mi propuesta y cuándo llamar. Mi tasa de cierre subió de 30% a 65% en dos meses.' },
    { name:'Diego Fuentes', role:'Dev independiente · Buenos Aires', avatar:'DF', stars:5, text:'Mis clientes me dicen que es la propuesta más profesional que han visto. Y firmar desde el celular les encanta. Zero fricción.' },
  ]
  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex justify-center gap-0.5 mb-4">
            {[...Array(5)].map((_,i) => <Star key={i} size={20} className="text-yellow-400 fill-yellow-400"/>)}
          </div>
          <h2 className="text-4xl font-extrabold text-surface-900">+2,400 freelancers ya cierran más</h2>
          <p className="text-surface-500 mt-3">Tasa de aprobación promedio: <strong className="text-surface-900">68%</strong> vs. 30% con propuestas por email.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t,i) => (
            <div key={i} className={`bg-surface-50 border border-surface-200 rounded-2xl p-6 transition-all duration-700 card-hover ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i*120}ms` }}>
              <div className="flex gap-0.5 mb-4">
                {[...Array(t.stars)].map((_,j) => <Star key={j} size={14} className="text-yellow-400 fill-yellow-400"/>)}
              </div>
              <p className="text-surface-700 text-sm leading-relaxed mb-5">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-surface-900 text-sm">{t.name}</p>
                  <p className="text-surface-400 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Pricing ─── */
function Pricing() {
  const [ref, inView] = useInView()
  const [annual, setAnnual] = useState(false)
  const plans = [
    {
      name:'Freelancer', price: annual ? 9 : 12, desc:'Para independientes que quieren cerrar más.',
      features:['5 propuestas activas','Firma digital','Notificaciones en tiempo real','1 plantilla personalizada','Soporte por chat'],
      cta:'Empezar gratis', highlight:false,
    },
    {
      name:'Pro', price: annual ? 25 : 32, desc:'Para quienes viven de sus propuestas.',
      features:['Propuestas ilimitadas','Todo de Freelancer','Analytics avanzado','Dominio personalizado','Pagos integrados (Stripe)','Plantillas ilimitadas','Soporte prioritario'],
      cta:'Empezar 14 días gratis', highlight:true,
    },
    {
      name:'Agencia', price: annual ? 65 : 79, desc:'Para equipos que manejan múltiples clientes.',
      features:['Todo de Pro','Hasta 10 usuarios','Workspace compartido','White-label completo','API access','Gerente de cuenta dedicado'],
      cta:'Hablar con ventas', highlight:false,
    },
  ]
  return (
    <section ref={ref} id="precios" className="py-24 bg-surface-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="section-label mb-4 block">Precios</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-surface-900 mb-4">
            Simple. <span className="text-gradient">Sin sorpresas.</span>
          </h2>
          <div className="inline-flex items-center gap-3 bg-white border border-surface-200 rounded-full p-1 mt-2">
            <button onClick={() => setAnnual(false)} className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${!annual ? 'bg-brand-600 text-white shadow-sm' : 'text-surface-500'}`}>Mensual</button>
            <button onClick={() => setAnnual(true)} className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${annual ? 'bg-brand-600 text-white shadow-sm' : 'text-surface-500'}`}>
              Anual <span className="text-accent-500 font-bold ml-1">−25%</span>
            </button>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p,i) => (
            <div key={i} className={`rounded-2xl p-8 border transition-all duration-700 card-hover ${p.highlight ? 'bg-brand-600 border-brand-500 shadow-2xl shadow-brand-600/20 scale-[1.02]' : 'bg-white border-surface-200'} ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i*120}ms` }}>
              {p.highlight && <div className="text-xs font-bold text-brand-200 uppercase tracking-widest mb-4">⭐ Más popular</div>}
              <h3 className={`font-extrabold text-xl mb-1 ${p.highlight ? 'text-white' : 'text-surface-900'}`}>{p.name}</h3>
              <p className={`text-sm mb-5 ${p.highlight ? 'text-brand-200' : 'text-surface-400'}`}>{p.desc}</p>
              <div className="mb-6">
                <span className={`text-5xl font-extrabold ${p.highlight ? 'text-white' : 'text-surface-900'}`}>${p.price}</span>
                <span className={`text-sm ml-1 ${p.highlight ? 'text-brand-200' : 'text-surface-400'}`}>/mes</span>
              </div>
              <Link to="/dashboard" className={`block text-center font-semibold py-3 rounded-xl mb-6 transition-all hover:scale-[1.02] active:scale-[0.98] ${p.highlight ? 'bg-white text-brand-600 hover:bg-brand-50 shadow-lg' : 'bg-brand-600 text-white hover:bg-brand-700 shadow-md shadow-brand-600/20'}`}>
                {p.cta}
              </Link>
              <ul className="space-y-2.5">
                {p.features.map((f,j) => (
                  <li key={j} className="flex items-center gap-2.5 text-sm">
                    <CheckCircle size={15} className={p.highlight ? 'text-brand-200 flex-shrink-0' : 'text-accent-500 flex-shrink-0'}/>
                    <span className={p.highlight ? 'text-brand-100' : 'text-surface-600'}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── CTA Final ─── */
function FinalCTA() {
  const [ref, inView] = useInView()
  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className={`bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 rounded-3xl p-12 md:p-16 relative overflow-hidden transition-all duration-700 ${inView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="text-5xl mb-5">🚀</div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
              Tu próxima propuesta<br/>
              <span className="text-brand-200">se cierra hoy</span>
            </h2>
            <p className="text-brand-200 text-lg mb-8 max-w-xl mx-auto">
              Únete a más de 2,400 freelancers que ya dejaron los PDFs y los emails de ida y vuelta.
            </p>
            <Link to="/dashboard" className="inline-flex items-center gap-2 bg-white text-brand-700 font-bold px-8 py-4 rounded-xl text-lg hover:bg-brand-50 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl">
              Crear mi cuenta gratis <ArrowRight size={20}/>
            </Link>
            <p className="text-brand-300 text-sm mt-4">Sin tarjeta de crédito · Cancela cuando quieras</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="bg-surface-950 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
          <div>
            <Logo white size={28}/>
            <p className="text-surface-500 text-sm mt-3 max-w-xs">La forma más rápida de crear, enviar y cerrar propuestas profesionales.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            {[
              { title:'Producto', links:['Funciones','Precios','Plantillas','Changelog'] },
              { title:'Empresa', links:['Nosotros','Blog','Casos de uso','Prensa'] },
              { title:'Legal', links:['Privacidad','Términos','Cookies'] },
            ].map((col,i) => (
              <div key={i}>
                <h4 className="text-white font-semibold mb-3">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(l => <li key={l}><a href="#" className="text-surface-500 hover:text-surface-300 transition-colors">{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-surface-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-surface-600 text-sm">© 2026 Propify. Hecho con ❤️ para freelancers que cierran.</p>
          <p className="text-surface-600 text-xs">propify.app</p>
        </div>
      </div>
    </footer>
  )
}

/* ─── Main Page ─── */
export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <HowItWorks />
        <Features />
        <Testimonials />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
