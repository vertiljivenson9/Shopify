import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, FileText, CheckCircle, Clock, Eye, TrendingUp, Bell, Settings, LogOut, ChevronRight, Send, MoreHorizontal, Search, DollarSign, Zap } from 'lucide-react'
import Logo from '../components/Logo'

const PROPOSALS = [
  { id:'p1', title:'Brand Identity — Zara MX', client:'Ana García', amount:4500, status:'aprobada', views:8, sent:'7 mar', lastActivity:'Firmó hace 2h' },
  { id:'p2', title:'Web App Dashboard — FinFlow', client:'Rodrigo Salas', amount:12000, status:'vista', views:4, sent:'6 mar', lastActivity:'Abrió hace 30 min' },
  { id:'p3', title:'E-commerce completo — ModaLocal', client:'Valentina Cruz', amount:8200, status:'enviada', views:1, sent:'5 mar', lastActivity:'Enviada, sin abrir' },
  { id:'p4', title:'Logo Pack — CaféHaus', client:'Tomás Herrera', amount:1800, status:'borrador', views:0, sent:'—', lastActivity:'Borrador sin enviar' },
  { id:'p5', title:'SEO + Contenido — Clínica Salud+', client:'Dr. Marco López', amount:2400, status:'rechazada', views:6, sent:'2 mar', lastActivity:'Pidió revisión' },
]

const STATUS_CONFIG = {
  aprobada:  { label:'Aprobada',  dot:'bg-accent-500', text:'text-accent-700',  bg:'bg-accent-500/10' },
  vista:     { label:'Vista',     dot:'bg-yellow-400', text:'text-yellow-700',  bg:'bg-yellow-400/10' },
  enviada:   { label:'Enviada',   dot:'bg-brand-400',  text:'text-brand-700',   bg:'bg-brand-500/10' },
  borrador:  { label:'Borrador',  dot:'bg-surface-400',text:'text-surface-600', bg:'bg-surface-100' },
  rechazada: { label:'Revisión',  dot:'bg-red-400',    text:'text-red-700',     bg:'bg-red-400/10' },
}

function Sidebar() {
  const nav = [
    { icon:<FileText size={18}/>, label:'Propuestas', active:true },
    { icon:<TrendingUp size={18}/>, label:'Analytics' },
    { icon:<Bell size={18}/>, label:'Notificaciones', badge:2 },
    { icon:<Settings size={18}/>, label:'Configuración' },
  ]
  return (
    <aside className="hidden md:flex flex-col w-60 bg-white border-r border-surface-200 h-screen sticky top-0">
      <div className="p-5 border-b border-surface-100">
        <Logo size={28}/>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {nav.map((n,i) => (
          <button key={i} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${n.active ? 'bg-brand-50 text-brand-700' : 'text-surface-600 hover:bg-surface-50 hover:text-surface-900'}`}>
            {n.icon}
            <span className="flex-1 text-left">{n.label}</span>
            {n.badge && <span className="w-5 h-5 bg-brand-600 text-white text-xs rounded-full flex items-center justify-center">{n.badge}</span>}
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-surface-100">
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface-50 cursor-pointer">
          <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-brand-700 rounded-full flex items-center justify-center text-white text-xs font-bold">JR</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-surface-900 truncate">Juan Ramírez</p>
            <p className="text-xs text-surface-400 truncate">Plan Pro</p>
          </div>
          <LogOut size={14} className="text-surface-400"/>
        </div>
      </div>
    </aside>
  )
}

function StatCard({ icon, label, value, trend, color }) {
  return (
    <div className="bg-white border border-surface-200 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          {icon}
        </div>
        {trend && <span className="text-xs text-accent-600 font-semibold bg-accent-500/10 px-2 py-0.5 rounded-full">{trend}</span>}
      </div>
      <p className="text-2xl font-extrabold text-surface-900">{value}</p>
      <p className="text-sm text-surface-400 mt-0.5">{label}</p>
    </div>
  )
}

export default function Dashboard() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('todas')
  const filtered = PROPOSALS.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.client.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'todas' || p.status === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="flex h-screen bg-surface-50 overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <div className="sticky top-0 bg-surface-50/80 backdrop-blur border-b border-surface-200 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h1 className="text-xl font-extrabold text-surface-900">Propuestas</h1>
            <p className="text-sm text-surface-400">Marzo 2026</p>
          </div>
          <Link to="/new" className="btn-primary text-sm py-2.5">
            <Plus size={16}/> Nueva propuesta
          </Link>
        </div>

        <div className="p-6 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard icon={<FileText size={18} className="text-brand-600"/>} label="Total propuestas" value="5" color="bg-brand-50" trend="+2 este mes"/>
            <StatCard icon={<CheckCircle size={18} className="text-accent-600"/>} label="Aprobadas" value="1" color="bg-accent-500/10" trend="68% promedio"/>
            <StatCard icon={<DollarSign size={18} className="text-yellow-600"/>} label="Valor en pipeline" value="$28,900" color="bg-yellow-400/10"/>
            <StatCard icon={<Eye size={18} className="text-purple-600"/>} label="Vistas totales" value="19" color="bg-purple-50"/>
          </div>

          {/* Proposals list */}
          <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
            <div className="p-5 border-b border-surface-100 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400"/>
                <input
                  type="text"
                  placeholder="Buscar propuesta o cliente..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 text-sm border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {['todas','aprobada','vista','enviada','borrador'].map(f => (
                  <button key={f} onClick={() => setFilter(f)} className={`px-3 py-2 text-xs font-semibold rounded-lg capitalize transition-colors ${filter===f ? 'bg-brand-600 text-white' : 'bg-surface-100 text-surface-600 hover:bg-surface-200'}`}>
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface-100">
                  <th className="text-xs text-surface-400 font-semibold uppercase tracking-wider text-left px-5 py-3">Propuesta</th>
                  <th className="text-xs text-surface-400 font-semibold uppercase tracking-wider text-left px-4 py-3 hidden md:table-cell">Estado</th>
                  <th className="text-xs text-surface-400 font-semibold uppercase tracking-wider text-left px-4 py-3 hidden lg:table-cell">Vistas</th>
                  <th className="text-xs text-surface-400 font-semibold uppercase tracking-wider text-right px-4 py-3">Valor</th>
                  <th className="px-4 py-3 w-10"/>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-50">
                {filtered.map(p => {
                  const s = STATUS_CONFIG[p.status]
                  return (
                    <tr key={p.id} className="hover:bg-surface-50 transition-colors group">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-brand-50 rounded-lg flex items-center justify-center flex-shrink-0">
                            <FileText size={16} className="text-brand-500"/>
                          </div>
                          <div>
                            <p className="font-semibold text-surface-900 text-sm">{p.title}</p>
                            <p className="text-xs text-surface-400">{p.client} · {p.lastActivity}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${s.bg} ${s.text}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`}/>
                          {s.label}
                        </span>
                      </td>
                      <td className="px-4 py-4 hidden lg:table-cell">
                        <div className="flex items-center gap-1 text-sm text-surface-500">
                          <Eye size={13}/> {p.views}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className="font-bold text-surface-900 text-sm">${p.amount.toLocaleString()}</span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link to={`/proposal/${p.id}`} className="p-1.5 rounded-lg hover:bg-surface-100 transition-colors" title="Ver propuesta">
                            <Eye size={15} className="text-surface-500"/>
                          </Link>
                          <button className="p-1.5 rounded-lg hover:bg-surface-100 transition-colors">
                            <MoreHorizontal size={15} className="text-surface-500"/>
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="py-16 text-center">
                <FileText size={32} className="text-surface-300 mx-auto mb-3"/>
                <p className="text-surface-400">No hay propuestas que coincidan.</p>
              </div>
            )}
          </div>

          {/* Quick action tip */}
          <div className="bg-gradient-to-r from-brand-600 to-brand-800 rounded-2xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Zap size={20} className="text-white"/>
            </div>
            <div className="flex-1">
              <p className="font-bold text-white">Tu propuesta de E-commerce lleva 48h sin respuesta</p>
              <p className="text-brand-200 text-sm">Envía un recordatorio amigable para reactivar la conversación.</p>
            </div>
            <button className="btn-secondary text-sm py-2 flex-shrink-0 border-white/30 bg-white/10 text-white hover:bg-white/20">
              <Send size={14}/> Recordatorio
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
