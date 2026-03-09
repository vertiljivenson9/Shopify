import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Plus, Trash2, Send, Eye, ChevronDown, GripVertical, Check, DollarSign } from 'lucide-react'
import Logo from '../components/Logo'

const TEMPLATES = [
  { id:'brand', label:'Branding & Identidad', emoji:'🎨' },
  { id:'web', label:'Diseño Web', emoji:'💻' },
  { id:'dev', label:'Desarrollo de software', emoji:'⚙️' },
  { id:'marketing', label:'Marketing & SEO', emoji:'📈' },
  { id:'blank', label:'En blanco', emoji:'📄' },
]

const DEFAULT_ITEMS = [
  { id:1, name:'Investigación y estrategia', qty:1, price:800, desc:'' },
  { id:2, name:'Diseño (3 conceptos)', qty:1, price:1500, desc:'' },
  { id:3, name:'Revisiones ilimitadas', qty:1, price:500, desc:'' },
]

export default function NewProposal() {
  const [step, setStep] = useState(1) // 1=template, 2=details, 3=preview
  const [template, setTemplate] = useState(null)
  const [title, setTitle] = useState('')
  const [client, setClient] = useState('')
  const [clientEmail, setClientEmail] = useState('')
  const [intro, setIntro] = useState('Gracias por tu interés en trabajar juntos. A continuación te presento mi propuesta para llevar tu marca al siguiente nivel.')
  const [items, setItems] = useState(DEFAULT_ITEMS)
  const [validity, setValidity] = useState('15 días')

  const total = items.reduce((s, i) => s + i.qty * i.price, 0)
  const deposit = Math.round(total * 0.5)

  const addItem = () => setItems([...items, { id: Date.now(), name:'', qty:1, price:0, desc:'' }])
  const removeItem = (id) => setItems(items.filter(i => i.id !== id))
  const updateItem = (id, field, val) => setItems(items.map(i => i.id===id ? {...i,[field]:val} : i))

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Header */}
      <header className="bg-white border-b border-surface-200 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/dashboard" className="p-2 rounded-lg hover:bg-surface-100 text-surface-500 transition-colors">
            <ArrowLeft size={18}/>
          </Link>
          <Logo size={26}/>
          <div className="flex-1"/>
          {/* Step indicator */}
          <div className="hidden sm:flex items-center gap-1">
            {[{n:1,l:'Plantilla'},{n:2,l:'Contenido'},{n:3,l:'Vista previa'}].map((s,i) => (
              <div key={i} className="flex items-center gap-1">
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${step===s.n ? 'bg-brand-600 text-white' : step>s.n ? 'bg-accent-500/10 text-accent-600' : 'bg-surface-100 text-surface-400'}`}>
                  {step > s.n ? <Check size={11}/> : <span>{s.n}</span>}
                  {s.l}
                </div>
                {i<2 && <ChevronDown size={12} className="text-surface-300 -rotate-90"/>}
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* STEP 1 — Template */}
        {step===1 && (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h1 className="text-3xl font-extrabold text-surface-900 mb-2">¿Qué tipo de propuesta?</h1>
              <p className="text-surface-500">Elige una plantilla para empezar más rápido</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              {TEMPLATES.map(t => (
                <button key={t.id} onClick={() => { setTemplate(t.id); setStep(2) }}
                  className={`p-5 bg-white rounded-2xl border-2 text-left transition-all hover:-translate-y-1 hover:shadow-lg active:scale-95 ${template===t.id ? 'border-brand-500 shadow-md shadow-brand-500/10' : 'border-surface-200 hover:border-brand-300'}`}>
                  <div className="text-3xl mb-3">{t.emoji}</div>
                  <p className="font-semibold text-surface-800 text-sm leading-snug">{t.label}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2 — Details */}
        {step===2 && (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-5">
              {/* Basic info */}
              <div className="bg-white rounded-2xl border border-surface-200 p-6">
                <h2 className="font-bold text-surface-900 mb-4">Información del proyecto</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Título de la propuesta *</label>
                    <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="ej. Brand Identity — Startup XYZ"
                      className="w-full px-4 py-3 rounded-xl border border-surface-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400"/>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-surface-700 mb-1.5">Nombre del cliente *</label>
                      <input value={client} onChange={e=>setClient(e.target.value)} placeholder="Ana García"
                        className="w-full px-4 py-3 rounded-xl border border-surface-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400"/>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-surface-700 mb-1.5">Email del cliente *</label>
                      <input value={clientEmail} onChange={e=>setClientEmail(e.target.value)} placeholder="ana@empresa.com" type="email"
                        className="w-full px-4 py-3 rounded-xl border border-surface-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400"/>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Introducción</label>
                    <textarea value={intro} onChange={e=>setIntro(e.target.value)} rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-surface-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 resize-none"/>
                  </div>
                </div>
              </div>

              {/* Services */}
              <div className="bg-white rounded-2xl border border-surface-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-surface-900">Servicios y precios</h2>
                  <button onClick={addItem} className="btn-ghost text-sm py-1.5">
                    <Plus size={15}/> Agregar
                  </button>
                </div>
                <div className="space-y-3">
                  {/* Header */}
                  <div className="grid grid-cols-12 gap-3 text-xs font-semibold text-surface-400 uppercase tracking-wider px-1">
                    <div className="col-span-5">Servicio</div>
                    <div className="col-span-2 text-center">Cant.</div>
                    <div className="col-span-3 text-right">Precio</div>
                    <div className="col-span-2"/>
                  </div>
                  {items.map((item,idx) => (
                    <div key={item.id} className="grid grid-cols-12 gap-3 items-center bg-surface-50 rounded-xl p-3 group">
                      <div className="col-span-5">
                        <input value={item.name} onChange={e=>updateItem(item.id,'name',e.target.value)}
                          placeholder={`Servicio ${idx+1}`}
                          className="w-full bg-transparent text-sm text-surface-800 placeholder-surface-400 focus:outline-none font-medium"/>
                      </div>
                      <div className="col-span-2">
                        <input type="number" min="1" value={item.qty} onChange={e=>updateItem(item.id,'qty',Number(e.target.value))}
                          className="w-full bg-white text-sm text-center border border-surface-200 rounded-lg py-1 focus:outline-none focus:ring-2 focus:ring-brand-500/30"/>
                      </div>
                      <div className="col-span-3">
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-surface-400 text-sm">$</span>
                          <input type="number" min="0" value={item.price} onChange={e=>updateItem(item.id,'price',Number(e.target.value))}
                            className="w-full pl-6 bg-white text-sm text-right border border-surface-200 rounded-lg py-1 focus:outline-none focus:ring-2 focus:ring-brand-500/30"/>
                        </div>
                      </div>
                      <div className="col-span-2 flex justify-end gap-1">
                        <div className="text-xs font-bold text-surface-900 hidden sm:block">
                          ${(item.qty*item.price).toLocaleString()}
                        </div>
                        <button onClick={() => removeItem(item.id)} className="p-1 rounded-lg text-surface-300 hover:text-red-500 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100">
                          <Trash2 size={13}/>
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-end pt-2 border-t border-surface-100">
                    <div className="text-right">
                      <p className="text-sm text-surface-400">Total del proyecto</p>
                      <p className="text-3xl font-extrabold text-surface-900">${total.toLocaleString()} <span className="text-base font-medium text-surface-400">USD</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right panel */}
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-surface-200 p-5 space-y-4">
                <h3 className="font-bold text-surface-900">Configuración</h3>
                <div>
                  <label className="block text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2">Validez de la propuesta</label>
                  <select value={validity} onChange={e=>setValidity(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/30">
                    <option>7 días</option>
                    <option>15 días</option>
                    <option>30 días</option>
                    <option>Sin vencimiento</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2">Anticipo requerido</label>
                  <div className="bg-surface-50 rounded-xl p-3">
                    <p className="text-lg font-bold text-surface-900">${deposit.toLocaleString()}</p>
                    <p className="text-xs text-surface-400">50% del total · ${total.toLocaleString()}</p>
                  </div>
                </div>
                <div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <div className="relative">
                      <input type="checkbox" defaultChecked className="sr-only"/>
                      <div className="w-9 h-5 bg-brand-600 rounded-full"/>
                      <div className="absolute top-0.5 right-0.5 w-4 h-4 bg-white rounded-full shadow"/>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-surface-700">Firma digital</p>
                      <p className="text-xs text-surface-400">El cliente debe firmar para aprobar</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-brand-50 border border-brand-100 rounded-2xl p-5">
                <h3 className="font-bold text-brand-800 mb-3 text-sm">Resumen</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-brand-600">Servicios</span><span className="font-semibold text-brand-900">{items.length}</span></div>
                  <div className="flex justify-between"><span className="text-brand-600">Total</span><span className="font-bold text-brand-900">${total.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-brand-600">Anticipo 50%</span><span className="font-bold text-brand-900">${deposit.toLocaleString()}</span></div>
                </div>
              </div>

              <div className="space-y-3">
                <button onClick={() => setStep(3)} className="btn-primary w-full justify-center">
                  <Eye size={16}/> Vista previa
                </button>
                <button className="btn-secondary w-full justify-center text-sm py-2.5">
                  Guardar borrador
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3 — Preview */}
        {step===3 && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden shadow-xl">
              {/* Proposal header */}
              <div className="bg-gradient-to-br from-brand-700 to-brand-900 p-10 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]"/>
                <div className="relative">
                  <Logo white size={28}/>
                  <div className="mt-8">
                    <p className="text-brand-300 text-sm font-medium mb-1">Propuesta para {client || 'tu cliente'}</p>
                    <h1 className="text-3xl font-extrabold mb-2">{title || 'Título de tu propuesta'}</h1>
                    <div className="flex items-center gap-6 mt-4 text-sm text-brand-200">
                      <span>📅 {new Date().toLocaleDateString('es-MX', {day:'numeric',month:'long',year:'numeric'})}</span>
                      <span>⏱️ Válida por {validity}</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Content */}
              <div className="p-8 space-y-8">
                {intro && (
                  <div>
                    <h2 className="font-bold text-surface-900 mb-3">Introducción</h2>
                    <p className="text-surface-600 leading-relaxed">{intro}</p>
                  </div>
                )}
                <div>
                  <h2 className="font-bold text-surface-900 mb-4">Alcance y precios</h2>
                  <div className="border border-surface-200 rounded-xl overflow-hidden">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-surface-50 border-b border-surface-200">
                          <th className="text-xs font-semibold text-surface-500 uppercase text-left px-4 py-3">Servicio</th>
                          <th className="text-xs font-semibold text-surface-500 uppercase text-center px-4 py-3">Cant.</th>
                          <th className="text-xs font-semibold text-surface-500 uppercase text-right px-4 py-3">Precio</th>
                          <th className="text-xs font-semibold text-surface-500 uppercase text-right px-4 py-3">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-surface-100">
                        {items.filter(i=>i.name).map(item => (
                          <tr key={item.id}>
                            <td className="px-4 py-3 text-sm text-surface-800 font-medium">{item.name}</td>
                            <td className="px-4 py-3 text-sm text-center text-surface-500">{item.qty}</td>
                            <td className="px-4 py-3 text-sm text-right text-surface-600">${item.price.toLocaleString()}</td>
                            <td className="px-4 py-3 text-sm text-right font-semibold text-surface-900">${(item.qty*item.price).toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="border-t-2 border-surface-200">
                        <tr className="bg-surface-50">
                          <td colSpan="3" className="px-4 py-4 text-right font-bold text-surface-900">Total</td>
                          <td className="px-4 py-4 text-right font-extrabold text-2xl text-surface-900">${total.toLocaleString()}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
                {/* CTA de firma */}
                <div className="bg-gradient-to-r from-brand-50 to-accent-500/5 border border-brand-100 rounded-2xl p-6 text-center">
                  <p className="font-bold text-surface-900 mb-1">¿Todo listo? ¡Aprueba y firmemos!</p>
                  <p className="text-surface-500 text-sm mb-4">Al aprobar, confirmas que estás de acuerdo con el alcance y los precios.</p>
                  <button className="btn-primary mx-auto text-base px-8">
                    ✅ Aprobar y firmar propuesta
                  </button>
                  <p className="text-xs text-surface-400 mt-3">Firma digital con validez legal · Sin crear cuenta</p>
                </div>
              </div>
            </div>
            {/* Action buttons */}
            <div className="flex gap-3 mt-6 justify-end">
              <button onClick={() => setStep(2)} className="btn-secondary">
                ← Editar
              </button>
              <Link to="/dashboard" className="btn-primary">
                <Send size={16}/> Enviar al cliente
              </Link>
            </div>
          </div>
        )}

        {/* Step navigation bottom */}
        {step > 1 && step < 3 && (
          <div className="flex justify-between mt-8">
            <button onClick={() => setStep(s=>s-1)} className="btn-secondary">← Atrás</button>
            <button onClick={() => setStep(s=>s+1)} className="btn-primary">Siguiente →</button>
          </div>
        )}
      </div>
    </div>
  )
}
