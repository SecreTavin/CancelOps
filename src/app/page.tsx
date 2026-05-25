"use client";

import { useState } from "react";
import SignaturePad from "@/src/components/SignaturePad";
import { 
  FileWarning, 
  Send, 
  Info, 
  LayoutDashboard, 
  FilePlus2, 
  ClipboardList, 
  TrendingUp, 
  AlertCircle,
  ListTodo,
  CheckCircle2,
  Clock,
  X
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from "recharts";

// --- DICIONÁRIOS E TIPAGENS ---
const ROUTING_MAP: Record<string, { dept: string; email: string }> = {
  Financeiro: { dept: "Diretoria Financeira", email: process.env.NEXT_PUBLIC_EMAIL_FINANCEIRO || "email.financeiro" },
  Logistica: { dept: "Gestão de Frota", email: process.env.NEXT_PUBLIC_EMAIL_LOGISTICA || "email.logistica" },
  Manutencao: { dept: "Engenharia e Manutenção", email: process.env.NEXT_PUBLIC_EMAIL_MANUTENCAO || "email.manutencao" },
  Seguranca: { dept: "Segurança do Trabalho", email: process.env.NEXT_PUBLIC_EMAIL_SEGURANCA || "email.seguranca" },
};

// Adiciona as assinaturas no "Banco de Dados"
type Pedido = {
  id: string;
  ordem: string;
  equipamento: string;
  motivo: string;
  solicitante: string;
  status: "Pendente" | "Concluído";
  data: string;
  assinaturaSolicitante: string;
  assinaturaGestor?: string; // Opcional, pois começa sem
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "pedidos" | "nova-ordem">("dashboard");
  
  // --- ESTADO GLOBAL (Banco de Dados) ---
  const [pedidos, setPedidos] = useState<Pedido[]>([]);

  // --- ESTADOS DO MODAL DE APROVAÇÃO ---
  const [isApprovalModalOpen, setIsApprovalModalOpen] = useState(false);
  const [pedidoToApprove, setPedidoToApprove] = useState<string | null>(null);
  const [assinaturaGestor, setAssinaturaGestor] = useState<string | null>(null);

  // Dados do Gráfico
  const CHART_DATA = [
    { name: "Financeiro", cancelamentos: pedidos.filter(p => p.motivo === "Financeiro").length, color: "#3b82f6" },
    { name: "Logística", cancelamentos: pedidos.filter(p => p.motivo === "Logistica").length, color: "#8b5cf6" },
    { name: "Manutenção", cancelamentos: pedidos.filter(p => p.motivo === "Manutencao").length, color: "#f59e0b" },
    { name: "Segurança", cancelamentos: pedidos.filter(p => p.motivo === "Seguranca").length, color: "#ef4444" },
  ];
  
  // Estados do Formulário
  const [formData, setFormData] = useState({ ordem: "", equipamento: "", motivo: "", descricao: "", solicitante: "" });
  const [assinatura, setAssinatura] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    let value = e.target.value;
    if (e.target.name === "ordem" || e.target.name === "equipamento") value = value.toUpperCase();
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!assinatura) return alert("A assinatura digital é obrigatória para formalização.");
    
    setIsSubmitting(true);
    
    const payload = {
      ordem: formData.ordem,
      equipamento: formData.equipamento,
      motivo: formData.motivo,
      descricao: formData.descricao,
      solicitante: formData.solicitante,
      destino: ROUTING_MAP[formData.motivo],
      assinatura
    };

    try {
      const response = await fetch('/api/cancelamento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const novoPedido: Pedido = {
          id: Math.random().toString(36).substring(2, 9),
          ordem: formData.ordem,
          equipamento: formData.equipamento,
          motivo: formData.motivo,
          solicitante: formData.solicitante,
          status: "Pendente",
          data: new Date().toLocaleDateString("pt-BR"),
          assinaturaSolicitante: assinatura // Salvamos a assinatura aqui!
        };

        setPedidos((prev) => [novoPedido, ...prev]);
        alert("Sucesso! Ordem registrada e E-mail disparado.");
        setFormData({ ordem: "", equipamento: "", motivo: "", descricao: "", solicitante: "" });
        setAssinatura(null);
        setActiveTab("pedidos");
      } else {
        alert("Erro ao disparar o e-mail no servidor.");
      }
    } catch (error) {
      console.error(error);
      alert("Falha de rede ao tentar conectar com a API.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- LÓGICA DE APROVAÇÃO DO GESTOR ---
  const openApproveModal = (id: string) => {
    setPedidoToApprove(id);
    setIsApprovalModalOpen(true);
  };

  const handleApprovePedido = () => {
    if (!assinaturaGestor || !pedidoToApprove) return alert("A assinatura do gestor é obrigatória.");
    
    // Atualiza o status e salva a assinatura do gestor no pedido correto
    setPedidos(pedidos.map(p => 
      p.id === pedidoToApprove 
        ? { ...p, status: "Concluído", assinaturaGestor: assinaturaGestor } 
        : p
    ));

    setIsApprovalModalOpen(false);
    setAssinaturaGestor(null);
    setPedidoToApprove(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex overflow-hidden selection:bg-blue-500/30">
      
      {/* ================= SIDEBAR ================= */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col hidden md:flex z-10">
        <div className="h-20 flex items-center px-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-600/20">
              <FileWarning className="text-white" size={24} />
            </div>
            <div>
              <h2 className="text-slate-100 font-bold text-lg leading-tight">Cancel<span className="text-blue-500">Ops</span></h2>
              <p className="text-slate-500 text-[10px] uppercase tracking-widest">Enterprise System</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <button onClick={() => setActiveTab("dashboard")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === "dashboard" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"}`}>
            <LayoutDashboard size={20} /> <span className="font-medium">Visão Geral</span>
          </button>
          
          <button onClick={() => setActiveTab("pedidos")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === "pedidos" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"}`}>
            <ListTodo size={20} /> <span className="font-medium">Pedidos em Aberto</span>
          </button>

          <button onClick={() => setActiveTab("nova-ordem")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === "nova-ordem" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"}`}>
            <FilePlus2 size={20} /> <span className="font-medium">Novo Cancelamento</span>
          </button>
        </nav>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 overflow-y-auto bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 relative">
        <div className="p-8 max-w-7xl mx-auto">
          
          {/* ---------------- TELA 1: DASHBOARD ---------------- */}
          {activeTab === "dashboard" && ( /* ... Código idêntico do Dashboard mantido ... */
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div>
                <h1 className="text-3xl font-bold text-slate-100 tracking-tight">Dashboard Operacional</h1>
                <p className="text-slate-400 mt-1">Visão em tempo real das baixas de ordens e impacto por área.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-6 opacity-10"><ClipboardList size={64} /></div>
                  <p className="text-slate-400 text-sm font-medium">Pedidos em Aberto (Hoje)</p>
                  <p className="text-4xl font-bold text-slate-100 mt-2">{pedidos.filter(p => p.status === "Pendente").length}</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-6 opacity-10"><FileWarning size={64} /></div>
                  <p className="text-slate-400 text-sm font-medium">Total de Cancelamentos (Mês)</p>
                  <p className="text-4xl font-bold text-slate-100 mt-2">{pedidos.length}</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-6 opacity-10 text-slate-500"><AlertCircle size={64} /></div>
                  <p className="text-slate-400 text-sm font-medium">Área Crítica Atual</p>
                  <p className="text-2xl font-bold text-slate-100 mt-2">
                    {pedidos.length === 0 ? "Nenhuma" : "Coletando Dados..."}
                  </p>
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg">
                <h3 className="text-lg font-semibold text-slate-200 mb-6">Impacto por Área Requerida</h3>
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={CHART_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                      <Tooltip cursor={{ fill: '#1e293b' }} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f1f5f9', borderRadius: '8px' }} />
                      <Bar dataKey="cancelamentos" radius={[6, 6, 0, 0]}>
                        {CHART_DATA.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* ---------------- TELA 2: PEDIDOS EM ABERTO (Com Assinaturas e Aprovação) ---------------- */}
          {activeTab === "pedidos" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-3xl font-bold text-slate-100 tracking-tight">Pedidos em Aberto</h1>
                  <p className="text-slate-400 mt-1">Acompanhe e valide o status das solicitações.</p>
                </div>
                <button onClick={() => setActiveTab("nova-ordem")} className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                  <FilePlus2 size={16} /> Nova Solicitação
                </button>
              </div>

              <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
                {pedidos.length === 0 ? (
                  <div className="p-12 text-center flex flex-col items-center">
                    <ListTodo size={48} className="text-slate-700 mb-4" />
                    <h3 className="text-lg font-medium text-slate-300">Nenhum pedido registrado</h3>
                    <p className="text-slate-500 mt-1">Sua fila de ordens de cancelamento está zerada no momento.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse whitespace-nowrap">
                      <thead>
                        <tr className="bg-slate-900/50 border-b border-slate-800 text-slate-400 text-sm">
                          <th className="p-4 font-medium">Ordem</th>
                          <th className="p-4 font-medium">Departamento</th>
                          <th className="p-4 font-medium">Data</th>
                          <th className="p-4 font-medium">Status</th>
                          <th className="p-4 font-medium">Assinatura Solicitante</th>
                          <th className="p-4 font-medium text-center">Ação / Validação</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {pedidos.map((pedido) => (
                          <tr key={pedido.id} className="hover:bg-slate-800/20 transition-colors items-center">
                            <td className="p-4 text-slate-200 font-medium">
                              {pedido.ordem}
                              <div className="text-xs text-slate-500 font-normal">{pedido.equipamento}</div>
                            </td>
                            <td className="p-4 text-slate-400">{ROUTING_MAP[pedido.motivo]?.dept || pedido.motivo}</td>
                            <td className="p-4 text-slate-400">{pedido.data}</td>
                            <td className="p-4">
                              {pedido.status === "Pendente" ? (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                  <Clock size={12} /> Pendente
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                  <CheckCircle2 size={12} /> Concluído
                                </span>
                              )}
                            </td>
                            {/* O "Carimbo" do solicitante */}
                            <td className="p-4">
                              <div className="bg-white p-1 rounded border border-slate-300 inline-block">
                                <img src={pedido.assinaturaSolicitante} alt="Assinatura" className="h-8 w-16 object-contain" />
                              </div>
                            </td>
                            {/* Ação do Gestor */}
                            <td className="p-4 text-center">
                              {pedido.status === "Pendente" ? (
                                <button 
                                  onClick={() => openApproveModal(pedido.id)}
                                  className="inline-flex items-center gap-2 bg-emerald-600/10 hover:bg-emerald-600 hover:text-white text-emerald-500 border border-emerald-600/30 px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                                >
                                  <CheckCircle2 size={16} /> Aprovar
                                </button>
                              ) : (
                                <div className="bg-white p-1 rounded border border-emerald-500 inline-block" title="Aprovado pelo Gestor">
                                  <img src={pedido.assinaturaGestor} alt="Assinatura Gestor" className="h-8 w-16 object-contain" />
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ---------------- TELA 3: FORMULÁRIO (NOVA ORDEM) ---------------- */}
          {activeTab === "nova-ordem" && ( /* ... Código idêntico do formulário mantido ... */
            <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="bg-slate-900 rounded-2xl shadow-2xl shadow-blue-900/10 border border-slate-800 overflow-hidden">
                <div className="bg-slate-900/80 px-8 py-6 flex items-center gap-4 border-b border-slate-800">
                  <div className="bg-blue-500/10 p-3 rounded-xl border border-blue-500/20">
                    <FileWarning className="text-blue-400" size={28} />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-slate-100">Termo de Cancelamento</h1>
                    <p className="text-slate-400 text-sm">Registro de nova solicitação</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">ID da Ordem *</label>
                      <input type="text" name="ordem" value={formData.ordem} required onChange={handleChange} placeholder="Ex: ORD-2026" className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-950 text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none placeholder-slate-600" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">Tag do Equipamento *</label>
                      <input type="text" name="equipamento" value={formData.equipamento} required onChange={handleChange} placeholder="Ex: 123-776" className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-950 text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none placeholder-slate-600 uppercase" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Motivo Principal *</label>
                    <select name="motivo" required onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-950 text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none appearance-none">
                      <option value="">Selecione a categoria técnica...</option>
                      <option value="Financeiro">Financeiro (Falta de Verba/Aprovação)</option>
                      <option value="Logistica">Logística (Atraso/Mudança de Rota)</option>
                      <option value="Manutencao">Manutenção (Quebra de Equipamento)</option>
                      <option value="Seguranca">Segurança (Risco Iminente/Interdição)</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Descrição Detalhada</label>
                    <textarea name="descricao" rows={3} onChange={handleChange} placeholder="Contexto adicional..." className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-950 text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none placeholder-slate-600 resize-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">E-mail do Solicitante *</label>
                    <input type="email" name="solicitante" required onChange={handleChange} placeholder="seu.nome@empresa.com.br" className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-950 text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none placeholder-slate-600" />
                  </div>

                  <div className="space-y-2 pt-4 border-t border-slate-800">
                    <label className="text-sm font-medium text-slate-300">Validação Jurídica *</label>
                    <SignaturePad onSignatureChange={setAssinatura} />
                  </div>

                  <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-4 px-6 rounded-xl transition-all flex items-center justify-center gap-2 mt-6">
                    {isSubmitting ? <span className="animate-pulse">Processando...</span> : <><Send size={18} /> Formalizar Cancelamento</>}
                  </button>
                </form>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* ================= MODAL DE APROVAÇÃO DO GESTOR ================= */}
      {isApprovalModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-2xl w-full max-w-md animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                <CheckCircle2 className="text-emerald-500" /> Validação do Gestor
              </h2>
              <button onClick={() => setIsApprovalModalOpen(false)} className="text-slate-400 hover:text-slate-200 transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <p className="text-sm text-slate-400 mb-6">
              Assine abaixo para formalizar a aprovação desta baixa de ordem.
            </p>

            <div className="mb-6">
              {/* Reaproveitar o componente de assinatura! */}
              <SignaturePad onSignatureChange={setAssinaturaGestor} />
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setIsApprovalModalOpen(false)}
                className="flex-1 px-4 py-3 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 font-medium transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={handleApprovePedido}
                className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-4 py-3 rounded-xl transition-colors"
              >
                Confirmar Aprovação
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}