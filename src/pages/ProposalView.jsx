import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { CheckCircle, Clock, Shield, Star, FileText, ChevronDown, ChevronUp, MessageSquare, Send } from 'lucide-react'
import Logo from '../components/Logo'

const DEMO_PROPOSAL = {
  title: 'Brand Identity — Zara MX',
  client: 'Ana García',
  freelancer: 'Juan Ramírez',
  date: '7 de marzo, 2026',
  validity: '15 días',
  intro: 'Hola Ana, gracias por contactarme. Tras nuestra conversación, estoy emocionado de presentarte esta propuesta para construir la identidad de marca de Zara MX. Mi objetivo es crear una marca que conecte con tu audiencia y comunique tu propuesta de valor de manera clara y memorable.',
  items: [
    { name:'Investigación de marca + estrategia', qty:1, price:800, desc:'Análisis competitivo, arquetipos de marca, posicionamiento y tono de voz.' },
    { name:'Logotipo (3 conceptos + revisiones ilimitadas)', qty:1, price:1500, desc:'Versiones en color, blanco/negro y para web y print.' },
    { name:'Manual de identidad visual', qty:1, price:1200, desc:'Guía completa de uso: colores, tipografía, espaciado, ejemplos de aplicación.' },
    { name:'Pack de aplicaciones digitales', qty:1, price:1000, desc:'Templates para Instagram, firma de email, presentación de marca.' },
  ],
  timeline: [
    { week:'Semana 1', task:'Investigación y brief de marca' },
    { week:'Semana 2-3', task:'Desarrollo de conceptos de logotipo' },
    { week:'Semana 4', task:'Revisiones y manual de identidad' },
    { week:'Semana 5', task:'Pack de aplicaciones + entrega final' },
  ],
  faqs: [
    { q:'¿Cuántas revisiones están incluidas?', a:'Las revisiones son ilimitadas hasta que estés 100% satisfecha. Tu opinión guía el proceso.' },
    { q:'¿Cómo se realiza el pago?', a:'50% al inicio ($2,250 USD) y 50% al finalizar. Aceptamos transferencia, PayPal y tarjeta.' },
    { q:'¿Qué archivos recibiré?', a:'Todos los archivos fuente (AI, SVG, PDF) + PNG y JPG listos para usar en todos los formatos.' },
  ]
}

function StatusBar({ signed }) {
  const steps = ['Enviada', 'Vista', 'En revisión', 'Aprobada']
  const current = signed ? 3 : 2
  return (
    <div className="flex items-center gap-1 flex-wrap">
      {steps.map((s,i) => (
        <div key={i} className="flex items-center gap-1">
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${i<=current ? 'bg-accent-500 text-white' : 'bg-surface-100 text-surface-400'}`}>
            {i<=current && <CheckCircle size={11}/>} {s}
          </div>
          {i<steps.length-1 && <div className={`w-4 h-0.5 ${i<current ? 'bg-accent-400' : 'bg-surface-200'}`}/>}
        </div>
      ))}
    </div>
  )
}

export default function ProposalView() {
  const { id } = useParams()
  const p = DEMO_PROPOSAL
  const total = p.items.reduce((s,i) => s + i.qty * i.price, 0)
  const deposit = Math.round(total * 0.5)

  const [openFaq, setOpenFaq] = useState(null)
  const [signed, setSigned] = useState(false)
  const [signing, setSigning] = useState(false)
  const [signName, setSignName] = useState('')
  const [question, setQuestion] = useState('')

  const handleSign = () => {
    if (!signName.trim()) return
    setSigning(true)
    setTimeout(() => { setSigned(true); setSigning(false) }, 1500)
  }

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Top strip */}
      <div className="bg-brand-600 py-2 px-4 text-center">
        <p className="text-brand-100 text-xs font-medium">
          📋 Propuesta enviada por <span className="text-white font-bold">{p.freelancer}</span> · Válida hasta el 22 de marzo, 2026
        </p>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-surface-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Logo size={26}/>
          <StatusBar signed={signed}/>
          {!signed && (
            <a href="#approve" className="btn-primary text-sm py-2 hidden sm:flex">
              ✅ Aprobar propuesta
            </a>
          )}
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">

        {/* Hero card */}
        <div className="bg-gradient-to-br from-brand-700 via-brand-800 to-surface-950 rounded-3xl overflow-hidden relative">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:32px_32px]"/>
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/3 rounded-full blur-3xl"/>
          <div className="relative p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-brand-400 to-brand-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg">
                JR
              </div>
              <div>
                <p className="text-brand-200 text-sm">Propuesta de</p>
                <p className="text-white font-bold">{p.freelancer}</p>
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3 leading-tight">{p.title}</h1>
            <p className="text-brand-200 mb-6">Para <span className="text-white font-semibold">{p.client}</span> · {p.date}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { label:'Inversión total', value:`$${total.toLocaleString()} USD`, icon:'💰' },
                { label:'Anticipo para iniciar', value:`$${deposit.toLocaleString()} USD`, icon:'🚀' },
                { label:'Tiempo de entrega', value:'5 semanas', icon:'📅' },
              ].map((s,i) => (
                <div key={i} className="bg-white/8 backdrop-blur rounded-2xl p-4">
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <p className="text-white font-bold text-lg">{s.value}</p>
                  <p className="text-brand-300 text-xs">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Intro */}
        <div className="bg-white rounded-2xl border border-surface-200 p-8">
          <h2 className="font-bold text-surface-900 text-xl mb-4">Hola, {p.client} 👋</h2>
          <p className="text-surface-600 leading-relaxed text-lg">{p.intro}</p>
        </div>

        {/* Services */}
        <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
          <div className="px-8 py-6 border-b border-surface-100">
            <h2 className="font-bold text-surface-900 text-xl">¿Qué está incluido?</h2>
          </div>
          <div className="divide-y divide-surface-50">
            {p.items.map((item,i) => (
              <div key={i} className="px-8 py-5 flex items-start justify-between gap-4 hover:bg-surface-50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-brand-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle size={15} className="text-brand-500"/>
                  </div>
                  <div>
                    <p className="font-semibold text-surface-900">{item.name}</p>
                    <p className="text-surface-500 text-sm mt-0.5">{item.desc}</p>
                  </div>
                </div>
                <p className="font-bold text-surface-900 flex-shrink-0">${item.price.toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div className="px-8 py-5 bg-surface-50 border-t-2 border-surface-200 flex justify-between items-center">
            <div>
              <p className="text-surface-500 text-sm">Inversión total del proyecto</p>
              <p className="text-xs text-surface-400 mt-0.5">Anticipo 50% para iniciar: <strong className="text-surface-700">${deposit.toLocaleString()}</strong></p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-extrabold text-surface-900">${total.toLocaleString()}</p>
              <p className="text-surface-400 text-sm">USD</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-2xl border border-surface-200 p-8">
          <h2 className="font-bold text-surface-900 text-xl mb-6">Timeline del proyecto</h2>
          <div className="relative">
            <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-brand-100"/>
            <div className="space-y-4">
              {p.timeline.map((t,i) => (
                <div key={i} className="flex items-start gap-5 relative">
                  <div className="w-8 h-8 bg-brand-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold z-10">
                    {i+1}
                  </div>
                  <div className="flex-1 pb-2">
                    <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">{t.week}</span>
                    <p className="text-surface-800 font-medium mt-0.5">{t.task}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-2xl border border-surface-200 p-8">
          <h2 className="font-bold text-surface-900 text-xl mb-5">Preguntas frecuentes</h2>
          <div className="space-y-3">
            {p.faqs.map((f,i) => (
              <div key={i} className="border border-surface-200 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq===i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-surface-50 transition-colors">
                  <span className="font-semibold text-surface-900 text-sm">{f.q}</span>
                  {openFaq===i ? <ChevronUp size={16} className="text-surface-400 flex-shrink-0"/> : <ChevronDown size={16} className="text-surface-400 flex-shrink-0"/>}
                </button>
                {openFaq===i && (
                  <div className="px-5 pb-4 text-sm text-surface-600 leading-relaxed border-t border-surface-100 pt-3">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Ask question */}
        <div className="bg-brand-50 border border-brand-100 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare size={18} className="text-brand-600"/>
            <h3 className="font-bold text-surface-900">¿Tienes alguna pregunta?</h3>
          </div>
          <div className="flex gap-3">
            <input value={question} onChange={e=>setQuestion(e.target.value)}
              placeholder="Escribe tu comentario o duda aquí..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-brand-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30"/>
            <button className="btn-primary py-2.5 px-4">
              <Send size={15}/>
            </button>
          </div>
        </div>

        {/* Approval section */}
        <div id="approve" className={`rounded-3xl overflow-hidden border-2 transition-all duration-500 ${signed ? 'border-accent-400 bg-accent-500/5' : 'border-brand-200 bg-gradient-to-br from-brand-50 to-white'}`}>
          {signed ? (
            <div className="p-10 text-center">
              <div className="w-20 h-20 bg-accent-500/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <CheckCircle size={40} className="text-accent-500"/>
              </div>
              <h2 className="text-3xl font-extrabold text-surface-900 mb-2">¡Propuesta aprobada! 🎉</h2>
              <p className="text-surface-500 mb-1">Firmado por <strong>{signName}</strong></p>
              <p className="text-surface-400 text-sm">{new Date().toLocaleString('es-MX')} · Ciudad de México</p>
              <div className="mt-6 inline-flex items-center gap-2 bg-accent-500/10 text-accent-700 px-5 py-2.5 rounded-full font-semibold text-sm">
                <Shield size={16}/> Firma digital con validez legal
              </div>
              <p className="text-surface-500 text-sm mt-6">Juan Ramírez recibirá una notificación ahora mismo. En breve se pondrá en contacto contigo para los siguientes pasos.</p>
            </div>
          ) : (
            <div className="p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <Star size={22} className="text-brand-600"/>
                <h2 className="text-2xl font-extrabold text-surface-900">¿Todo listo para arrancar?</h2>
              </div>
              <p className="text-surface-600 mb-6">Al aprobar esta propuesta confirmas que estás de acuerdo con el alcance, precios y términos. Recibirás una copia por email.</p>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-semibold text-surface-700 mb-1.5">Tu nombre completo (para la firma)</label>
                  <input value={signName} onChange={e=>setSignName(e.target.value)}
                    placeholder="Ana García"
                    className="w-full px-4 py-3 rounded-xl border border-surface-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400"/>
                </div>
                <button onClick={handleSign} disabled={!signName.trim() || signing}
                  className={`btn-primary w-full justify-center text-base py-4 ${(!signName.trim() || signing) ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  {signing ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/> Procesando firma...</>
                  ) : (
                    <>✅ Aprobar y firmar propuesta — ${total.toLocaleString()} USD</>
                  )}
                </button>
                <div className="flex items-center gap-4 text-xs text-surface-400 pt-1">
                  <span className="flex items-center gap-1.5"><Shield size={12} className="text-brand-400"/>Firma digital segura</span>
                  <span className="flex items-center gap-1.5"><Clock size={12} className="text-brand-400"/>Válida por {p.validity}</span>
                  <span className="flex items-center gap-1.5"><FileText size={12} className="text-brand-400"/>Copia por email</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-8 text-xs text-surface-400">
        Propuesta creada con <span className="font-semibold text-brand-600">Propify</span> · propify.app
      </div>
    </div>
  )
}
