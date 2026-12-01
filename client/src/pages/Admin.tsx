import { useState } from "react";
import { toast } from "sonner";
import { Link } from "wouter";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import {
  ArrowUpRight,
  BarChart3,
  Bell,
  ChevronDown,
  CircleDollarSign,
  LayoutDashboard,
  MoreHorizontal,
  Package,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Signal,
  Truck,
  Warehouse,
} from "lucide-react";

const orders = [
  { id: "BT-24011", customer: "Amélia José", product: "Kit Starlink", option: "Com instalação", amount: "38.792 MT", status: "Pago", statusClass: "paid", date: "Hoje, 09:42" },
  { id: "BT-24010", customer: "Carlos Mucavele", product: "Kit DStv", option: "Sem instalação", amount: "4.990 MT", status: "A preparar", statusClass: "preparing", date: "Hoje, 08:17" },
  { id: "BT-24009", customer: "Nádia Sitoe", product: "Câmera Wi‑Fi HD", option: "Com instalação", amount: "5.192 MT", status: "Instalação", statusClass: "install", date: "Ontem, 16:55" },
  { id: "BT-24008", customer: "Elias Tembe", product: "Kit GOtv", option: "Com instalação", amount: "3.752 MT", status: "Enviado", statusClass: "shipped", date: "Ontem, 14:21" },
  { id: "BT-24007", customer: "Fátima Langa", product: "Antena Digital HD", option: "Sem instalação", amount: "1.290 MT", status: "Pago", statusClass: "paid", date: "28 Nov, 11:03" },
];

const stock = [
  { name: "Kit Starlink", sku: "BT-STAR-01", stock: 18, threshold: 10, color: "lime" },
  { name: "Kit DStv", sku: "BT-DSTV-01", stock: 32, threshold: 15, color: "orange" },
  { name: "Kit GOtv", sku: "BT-GOTV-01", stock: 26, threshold: 15, color: "blue" },
  { name: "Câmera Wi‑Fi HD", sku: "BT-CAM-01", stock: 11, threshold: 12, color: "cream" },
];

function Gate({ loading = false }: { loading?: boolean }) {
  return <div className="admin-gate"><div className="admin-gate-card">
    <div className="brand admin-brand"><span className="brand-mark"><Signal size={19} /></span><span>buytou</span></div>
    <div className="module-icon">{loading ? <LayoutDashboard size={28} /> : <ShieldCheck size={28} />}</div>
    {loading ? <><h1>A abrir o painel...</h1><p>Estamos a validar a tua sessão de administrador.</p></> : <><div className="section-label">ÁREA RESERVADA</div><h1>Dashboard Buytou</h1><p>Entra com a tua conta Buytou para gerir vendas, stock, instalações e estados de encomenda.</p><button className="admin-add-button" onClick={() => startLogin()}>Entrar / criar conta <ArrowUpRight size={15} /></button><Link className="gate-back" href="/">Voltar à loja</Link></>}
  </div></div>;
}

export default function Admin() {
  const auth = trpc.auth.me.useQuery();
  const [active, setActive] = useState("Visão geral");
  const [query, setQuery] = useState("");
  const filteredOrders = orders.filter((order) => `${order.id} ${order.customer} ${order.product}`.toLowerCase().includes(query.toLowerCase()));
  const nav = [
    { label: "Visão geral", icon: LayoutDashboard },
    { label: "Encomendas", icon: ShoppingBag },
    { label: "Produtos & stock", icon: Warehouse },
    { label: "Instalações", icon: Truck },
  ];

  if (auth.isLoading) return <Gate loading />;
  if (!auth.data) return <Gate />;

  return <div className="admin-shell">
    <aside className="admin-sidebar">
      <Link href="/" className="brand admin-brand"><span className="brand-mark"><Signal size={19} /></span><span>buytou</span></Link>
      <div className="admin-context"><span>PAINEL DE OPERAÇÕES</span><strong>Black Friday <em>’26</em></strong><small><span className="live-dot" /> Campanha ativa</small></div>
      <nav className="admin-nav">{nav.map(({ label, icon: Icon }) => <button key={label} className={active === label ? "active" : ""} onClick={() => setActive(label)}><Icon size={17} />{label}{label === "Encomendas" && <b>12</b>}</button>)}</nav>
      <div className="admin-sidebar-bottom">
        <button onClick={() => toast.info("Definições", { description: "As preferências do painel ficarão disponíveis na versão de produção." })}><Settings size={17} /> Definições</button>
        <button onClick={() => toast.info("Ajuda Buytou", { description: "suporte@buytou.co.mz" })}><ShieldCheck size={17} /> Ajuda & suporte</button>
        <div className="admin-user"><div className="admin-avatar">IA</div><div><strong>Isaquiela Admin</strong><span>Administrador</span></div><MoreHorizontal size={17} /></div>
      </div>
    </aside>

    <main className="admin-main">
      <header className="admin-header"><div><div className="section-label">SÁBADO, 28 NOV 2026</div><h1>{active === "Visão geral" ? "Bom dia, Isaquiela." : active}</h1></div><div className="admin-header-actions"><button className="admin-notification" onClick={() => toast.info("Notificações", { description: "Tem 3 atualizações para rever." })}><Bell size={18} /><span>3</span></button><button className="admin-add-button" onClick={() => toast.success("Novo produto", { description: "Formulário de produto pronto para ligação à base de dados." })}><Plus size={17} /> Novo produto</button></div></header>
      {active === "Visão geral" ? <>
        <section className="stats-grid">
          <div className="stat-card stat-highlight"><div className="stat-top"><span>VENDAS NA CAMPANHA</span><CircleDollarSign size={18} /></div><strong>184.920 <small>MT</small></strong><div className="stat-bottom"><span className="trend-up">↑ 18,4%</span><span>vs. campanha anterior</span></div><div className="stat-spark"><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
          <div className="stat-card"><div className="stat-top"><span>ENCOMENDAS</span><ShoppingBag size={18} /></div><strong>48</strong><div className="stat-bottom"><span className="trend-up">↑ 12,0%</span><span>esta semana</span></div><div className="stat-bar"><i style={{ width: "72%" }} /></div></div>
          <div className="stat-card"><div className="stat-top"><span>A PREPARAR</span><Package size={18} /></div><strong>12</strong><div className="stat-bottom"><span className="trend-warn">● precisa de atenção</span></div><div className="stat-bar warn"><i style={{ width: "38%" }} /></div></div>
          <div className="stat-card"><div className="stat-top"><span>INSTALAÇÕES</span><Truck size={18} /></div><strong>19</strong><div className="stat-bottom"><span>próximos 7 dias</span></div><div className="stat-bar blue"><i style={{ width: "54%" }} /></div></div>
        </section>

        <section className="admin-content-grid">
          <div className="panel orders-panel"><div className="panel-header"><div><span className="panel-eyebrow">ATIVIDADE RECENTE</span><h2>Últimas encomendas</h2></div><button className="panel-link" onClick={() => setActive("Encomendas")}>Ver todas <ArrowUpRight size={15} /></button></div><div className="table-tools"><div className="table-search"><Search size={16} /><input placeholder="Pesquisar encomenda..." value={query} onChange={(event) => setQuery(event.target.value)} /></div><button className="filter-button">Últimos 30 dias <ChevronDown size={15} /></button></div><div className="orders-table"><div className="table-head"><span>ENCOMENDA</span><span>CLIENTE</span><span>VALOR</span><span>ESTADO</span><span>DATA</span><span /></div>{filteredOrders.map((order) => <div className="table-row" key={order.id}><div><strong>{order.id}</strong><span>{order.product} · {order.option}</span></div><span className="customer-name">{order.customer}</span><strong>{order.amount}</strong><span className={`order-status ${order.statusClass}`}>{order.status}</span><span className="order-date">{order.date}</span><button className="row-menu" onClick={() => toast.info(order.id, { description: "Ações da encomenda disponíveis quando a API de pedidos estiver ligada." })}><MoreHorizontal size={17} /></button></div>)}</div></div>
          <div className="panel stock-panel"><div className="panel-header"><div><span className="panel-eyebrow">INVENTÁRIO</span><h2>Stock dos kits</h2></div><button className="icon-button" onClick={() => setActive("Produtos & stock")}><ArrowUpRight size={16} /></button></div><div className="stock-list">{stock.map((item) => <div className="stock-item" key={item.sku}><div className={`stock-symbol ${item.color}`}><Package size={17} /></div><div className="stock-info"><strong>{item.name}</strong><span>{item.sku}</span><div className="stock-progress"><i style={{ width: `${Math.min(100, (item.stock / 40) * 100)}%` }} /></div></div><div className={`stock-value ${item.stock <= item.threshold ? "low" : ""}`}><strong>{item.stock}</strong><span>un.</span></div></div>)}</div><button className="stock-cta" onClick={() => setActive("Produtos & stock")}>Gerir inventário <ArrowUpRight size={15} /></button></div>
        </section>

        <section className="admin-bottom-grid"><div className="panel campaign-panel"><div className="campaign-copy"><span className="panel-eyebrow">CAMPANHA ATIVA</span><h2>20% em kit<br /><em>+ instalação</em></h2><p>O desconto está a ser aplicado automaticamente nos pedidos com instalação.</p><button onClick={() => toast.info("Campanha Black Friday", { description: "A campanha está ativa até 30 Nov 2026, 23:59." })}>Ver campanha <ArrowUpRight size={15} /></button></div><div className="campaign-orbit"><span>20</span><small>% OFF</small></div></div><div className="panel quick-panel"><span className="panel-eyebrow">ACESSO RÁPIDO</span><h2>O que precisas de fazer?</h2><div className="quick-actions"><button onClick={() => setActive("Encomendas")}><ShoppingBag size={18} /><span>Ver pedidos<br /><small>12 por preparar</small></span><ArrowUpRight size={15} /></button><button onClick={() => setActive("Instalações")}><Truck size={18} /><span>Agendar instalação<br /><small>5 por confirmar</small></span><ArrowUpRight size={15} /></button></div></div></section>
      </> : <section className="panel simple-admin-view"><div className="panel-header"><div><span className="panel-eyebrow">MÓDULO EM PREPARAÇÃO</span><h2>{active}</h2></div><button className="admin-add-button" onClick={() => toast.success("Ação registada", { description: "Este módulo está pronto para ligação ao backend." })}><Plus size={17} /> Adicionar</button></div><div className="module-placeholder"><div className="module-icon"><BarChart3 size={28} /></div><h3>Dados prontos para ligar à API</h3><p>O painel visual já contempla os estados e ações principais. A próxima camada é substituir os dados de demonstração por procedimentos tRPC protegidos por autenticação admin.</p><div className="integration-pills"><span>Drizzle schema</span><span>tRPC procedures</span><span>Role: admin</span></div></div></section>}
    </main>
  </div>;
}
