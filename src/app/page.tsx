"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  ChevronDown,
  Leaf,
  MapPin,
  Menu,
  ShieldCheck,
  Store,
  TrendingUp,
  UtensilsCrossed,
  X,
} from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Screen = "criteria" | "recommendations" | "detail";
type Criteria = {
  province: string;
  category: "Food" | "Beverage";
  budget: number;
  profit: number;
};

const provinces = [
  "Aceh","Sumatera Utara","Sumatera Barat","Riau","Kepulauan Riau","Jambi","Sumatera Selatan","Bengkulu","Lampung","Kepulauan Bangka Belitung","Banten","DKI Jakarta","Jawa Barat","Jawa Tengah","DI Yogyakarta","Jawa Timur","Bali","Nusa Tenggara Barat","Nusa Tenggara Timur","Kalimantan Barat","Kalimantan Tengah","Kalimantan Selatan","Kalimantan Timur","Kalimantan Utara","Sulawesi Utara","Sulawesi Tengah","Sulawesi Selatan","Sulawesi Tenggara","Gorontalo","Sulawesi Barat","Maluku","Maluku Utara","Papua","Papua Barat","Papua Selatan","Papua Tengah","Papua Pegunungan","Papua Barat Daya",
];

const menuSeed = [
  { name: "Rawon", category: "Traditional cuisine", score: 92, interest: "High", competition: "Moderate", cost: 14000, margin: 48, image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85", reason: "Strong regional demand with a differentiated traditional menu and stable ingredient availability." },
  { name: "Nasi Pecel", category: "Traditional cuisine", score: 89, interest: "High", competition: "Moderate", cost: 9000, margin: 52, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85", reason: "Accessible production cost and familiar flavors support broad market appeal." },
  { name: "Tahu Tek", category: "Street food", score: 87, interest: "Stable", competition: "Low", cost: 7000, margin: 55, image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=900&q=85", reason: "Low-cost ingredients and lower local competition offer an entry opportunity." },
  { name: "Soto Lamongan", category: "Traditional cuisine", score: 84, interest: "Stable", competition: "Moderate", cost: 11000, margin: 50, image: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=900&q=85", reason: "Recognizable regional identity with flexible serving combinations." },
  { name: "Es Dawet Ayu", category: "Beverage", score: 81, interest: "Growing", competition: "Low", cost: 6000, margin: 58, image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85", reason: "Complementary beverage product with potential shared retail traffic." },
];

const rupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);

export default function Home() {
  const [screen, setScreen] = useState<Screen>("criteria");
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState<"Food" | "Beverage">("Food");
  const [province, setProvince] = useState("");
  const [budget, setBudget] = useState("");
  const [profit, setProfit] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState(menuSeed[0]);
  const [detailTab, setDetailTab] = useState<"combo" | "sustainability">("combo");

  const criteria: Criteria = useMemo(() => ({
    province: province || "Jawa Timur",
    category,
    budget: Number(budget.replace(/\D/g,"")) || 5000000,
    profit: Number(profit.replace(/\D/g,"")) || 3000000,
  }), [province, category, budget, profit]);

  const generate = () => {
    const nextErrors: Record<string, string> = {};
    if (!province) nextErrors.province = "Pilih provinsi";
    if (!budget || Number(budget.replace(/\D/g,"")) <= 0) nextErrors.budget = "Masukkan modal awal";
    if (!profit || Number(profit.replace(/\D/g,"")) <= 0) nextErrors.profit = "Masukkan target laba";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setScreen("recommendations");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 900);
  };

  const formatInput = (value: string) => {
    const digits = value.replace(/\D/g,"");
    if (!digits) return "";
    return new Intl.NumberFormat("id-ID").format(Number(digits));
  };

  return (
    <main className="min-h-screen bg-[var(--ivory)] text-[var(--navy)]">
      <Header onMenu={() => setMenuOpen(true)} onHome={() => setScreen("criteria")} />
      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}

      {screen === "criteria" && (
        <>
          <section className="relative overflow-hidden border-b border-[var(--beige)]">
            <div className="mx-auto grid min-h-[610px] max-w-[1180px] items-center gap-10 px-5 py-14 md:grid-cols-[1.05fr_.95fr] lg:px-8">
              <div className="relative z-10 max-w-[620px]">
                <div className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--terracotta)]">
                  <span className="h-px w-8 bg-[var(--terracotta)]" />
                  UMKM culinary intelligence
                </div>
                <h1 className="text-[44px] font-semibold leading-[1.08] tracking-[-0.035em] md:text-[64px]">
                  Find the right culinary business opportunity for your region.
                </h1>
                <p className="mt-6 max-w-[520px] text-lg leading-8 text-[var(--slate)]">
                  Discover culinary opportunities based on regional market trends, competition, financial feasibility, and business sustainability.
                </p>
                <button onClick={() => document.getElementById("criteria-form")?.scrollIntoView({ behavior:"smooth" })} className="primary-button mt-8">
                  Start Business Analysis <ArrowRight size={18} />
                </button>
              </div>
              <div className="relative hidden h-[480px] md:block">
                <div className="absolute inset-y-8 right-0 w-[88%] overflow-hidden rounded-[32px] shadow-[0_24px_70px_rgba(36,50,71,.16)]">
                  <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=88" alt="Indonesian culinary dishes" className="h-full w-full object-cover" />
                </div>
                <div className="absolute bottom-14 left-0 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--teal)]/10 text-[var(--teal)]"><MapPin size={21} /></div>
                    <div><p className="text-xs text-[var(--slate)]">Regional intelligence</p><p className="font-semibold">Data-led, province-aware</p></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="criteria-form" className="mx-auto max-w-[1180px] px-5 py-16 lg:px-8">
            <div className="mb-8 max-w-[620px]">
              <p className="section-kicker">Business criteria</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-[40px]">Tell us about your business idea</h2>
              <p className="mt-3 text-[var(--slate)]">Recommendations are generated only after you complete this analysis.</p>
            </div>
            <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
              <div className="rounded-[24px] border border-[var(--beige)] bg-white p-6 shadow-[0_12px_40px_rgba(36,50,71,.06)] md:p-8">
                <div className="grid gap-7 md:grid-cols-2">
                  <label className="field">
                    <span>Province <b>*</b></span>
                    <div className="relative">
                      <select value={province} onChange={e => setProvince(e.target.value)} className={errors.province ? "input error" : "input"}>
                        <option value="">Select province</option>
                        {provinces.map(p => <option key={p}>{p}</option>)}
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--slate)]" size={18} />
                    </div>
                    {errors.province && <small>{errors.province}</small>}
                  </label>
                  <div className="field">
                    <span>Business category <b>*</b></span>
                    <div className="grid grid-cols-2 gap-3">
                      {(["Food","Beverage"] as const).map(item => (
                        <button key={item} type="button" onClick={() => setCategory(item)} className={`category-button ${category === item ? "active" : ""}`}>
                          {item === "Food" ? <UtensilsCrossed size={20} /> : <span className="text-xl">◆</span>}
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                  <label className="field">
                    <span>Available budget <b>*</b></span>
                    <div className="currency-input"><em>Rp</em><input value={budget} onChange={e => setBudget(formatInput(e.target.value))} inputMode="numeric" placeholder="5.000.000" /></div>
                    <small className={errors.budget ? "visible" : ""}>{errors.budget || "Available initial business capital"}</small>
                  </label>
                  <label className="field">
                    <span>Target monthly profit <b>*</b></span>
                    <div className="currency-input"><em>Rp</em><input value={profit} onChange={e => setProfit(formatInput(e.target.value))} inputMode="numeric" placeholder="3.000.000" /></div>
                    <small className={errors.profit ? "visible" : ""}>{errors.profit || "Desired net operating profit per month"}</small>
                  </label>
                </div>
                <button onClick={generate} disabled={loading} className="primary-button mt-8 w-full justify-center md:w-auto">
                  {loading ? <><span className="spinner" /> Analyzing criteria...</> : <>Generate My Recommendations <ArrowRight size={18} /></>}
                </button>
              </div>
              <aside className="rounded-[24px] bg-[var(--navy)] p-7 text-white">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/10"><BarChart3 size={21} /></div>
                <h3 className="mt-6 text-xl font-semibold">How recommendations work</h3>
                <ol className="mt-5 space-y-5">
                  {["Regional market suitability","Competition and trend stability","Budget and target profit"].map((item,index) => (
                    <li key={item} className="flex gap-3 text-sm text-white/75"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--soft-gold)] text-xs font-bold text-[var(--navy)]">{index+1}</span>{item}</li>
                  ))}
                </ol>
              </aside>
            </div>
          </section>
        </>
      )}

      {screen === "recommendations" && (
        <section className="mx-auto max-w-[1180px] px-5 py-10 lg:px-8">
          <button onClick={() => setScreen("criteria")} className="back-button"><ArrowLeft size={17} /> Edit criteria</button>
          <div className="mt-7 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-kicker">Personalized opportunities</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-[44px]">Recommended for {criteria.province}</h1>
              <p className="mt-3 max-w-[650px] text-[var(--slate)]">Ranked using regional suitability, competition, trend stability, and financial feasibility.</p>
            </div>
            <div className="illustrative-badge">Illustrative preview</div>
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            <SummaryChip label="Province" value={criteria.province} />
            <SummaryChip label="Category" value={criteria.category} />
            <SummaryChip label="Budget" value={rupiah(criteria.budget)} />
            <SummaryChip label="Target profit" value={rupiah(criteria.profit)} />
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {menuSeed.map((item,index) => (
              <button key={item.name} onClick={() => { setSelectedMenu(item); setScreen("detail"); setDetailTab("combo"); window.scrollTo({top:0,behavior:"smooth"}); }} className="recommendation-card group text-left">
                <div className="relative h-[210px] overflow-hidden">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                  <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold shadow">#{index+1} Recommended</div>
                  <div className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full border-4 border-white bg-[var(--navy)] text-sm font-bold text-white shadow-lg">{item.score}</div>
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--terracotta)]">{item.category}</p>
                  <h3 className="mt-1 text-2xl font-semibold">{item.name}</h3>
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-[var(--slate)]">{item.reason}</p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <Metric label="Interest" value={item.interest} tone="teal" />
                    <Metric label="Competition" value={item.competition} />
                  </div>
                  <div className="mt-5 flex items-end justify-between border-t border-[var(--beige)] pt-4">
                    <div><p className="text-xs text-[var(--slate)]">Est. cost/serving</p><p className="mt-1 font-bold">{rupiah(item.cost)}</p></div>
                    <div className="text-right"><p className="text-xs text-[var(--slate)]">Gross margin</p><p className="mt-1 font-bold text-[var(--teal)]">{item.margin}%</p></div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {screen === "detail" && (
        <DetailView
          criteria={criteria}
          menu={selectedMenu}
          tab={detailTab}
          setTab={setDetailTab}
          onBack={() => setScreen("recommendations")}
        />
      )}
      <Footer />
    </main>
  );
}

function Header({onMenu,onHome}:{onMenu:()=>void;onHome:()=>void}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--beige)] bg-[var(--ivory)]/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5 lg:px-8">
        <button onClick={onHome} className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-[11px] bg-[var(--navy)] text-white"><UtensilsCrossed size={18} /></div>
          <div className="text-left leading-tight"><p className="font-bold tracking-tight">Kulineria</p><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--terracotta)]">UMKM Intelligence</p></div>
        </button>
        <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
          <button onClick={onHome}>Home</button>
          <a href="#criteria-form">How It Works</a>
          <a href="#methodology">Methodology</a>
        </nav>
        <button onClick={onMenu} className="grid h-10 w-10 place-items-center rounded-full border border-[var(--beige)] md:hidden"><Menu size={19} /></button>
      </div>
    </header>
  );
}

function MobileMenu({onClose}:{onClose:()=>void}) {
  return (
    <div className="fixed inset-0 z-50 bg-[var(--navy)] p-6 text-white">
      <div className="flex justify-end"><button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full border border-white/20"><X /></button></div>
      <nav className="mt-16 grid gap-8 text-3xl font-semibold"><button onClick={onClose}>Home</button><button onClick={onClose}>How It Works</button><button onClick={onClose}>Methodology</button></nav>
    </div>
  );
}

function SummaryChip({label,value}:{label:string;value:string}) {
  return <div className="rounded-xl border border-[var(--beige)] bg-white px-4 py-3"><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--slate)]">{label}</p><p className="mt-1 text-sm font-bold">{value}</p></div>;
}

function Metric({label,value,tone}:{label:string;value:string;tone?: "teal"}) {
  return <div className="rounded-lg bg-[var(--ivory)] px-3 py-2"><p className="text-[10px] text-[var(--slate)]">{label}</p><p className={`mt-1 text-xs font-bold ${tone ? "text-[var(--teal)]" : "text-[var(--navy)]"}`}>{value}</p></div>;
}

function DetailView({criteria,menu,tab,setTab,onBack}:{criteria:Criteria;menu:(typeof menuSeed)[number];tab:"combo"|"sustainability";setTab:(tab:"combo"|"sustainability")=>void;onBack:()=>void}) {
  const [price,setPrice] = useState(menu.cost * 2.1);
  const [fixedCost,setFixedCost] = useState(4200000);
  const [sales,setSales] = useState(100);
  const grossProfit = price-menu.cost;
  const margin = price ? (grossProfit/price)*100 : 0;
  const contribution = grossProfit*sales-fixedCost;
  const bepUnits = grossProfit ? Math.ceil(fixedCost/grossProfit) : 0;
  const requiredUnits = grossProfit ? Math.ceil((fixedCost+criteria.profit)/grossProfit) : 0;

  const combos = [
    {name:`${menu.name} + Rice + Salted Egg`,items:["Main menu","Rice","Salted egg"],hpp:menu.cost+4500+3500,price:price+7000,reason:"Moderately priced pairing with strong ingredient overlap."},
    {name:`${menu.name} + Rice + Tempeh`,items:["Main menu","Rice","Fried tempeh"],hpp:menu.cost+4500+3000,price:price+6500,reason:"A cost-efficient combination with familiar local sides."},
    {name:`${menu.name} + Rice + Iced Tea`,items:["Main menu","Rice","Iced tea"],hpp:menu.cost+4500+2500,price:price+6000,reason:"Adds beverage sales while keeping the main menu central."},
  ];

  const forecast = [
    {month:"Jan",historical:62,forecast:64},{month:"Feb",historical:68,forecast:67},{month:"Mar",historical:65,forecast:69},
    {month:"Apr",historical:74,forecast:72},{month:"May",historical:71,forecast:75},{month:"Jun",historical:76,forecast:78},
  ];

  return (
    <section className="pb-16">
      <div className="border-b border-[var(--beige)] bg-white">
        <div className="mx-auto max-w-[1180px] px-5 py-7 lg:px-8">
          <button onClick={onBack} className="back-button"><ArrowLeft size={17} /> Back to recommendations</button>
          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
            <img src={menu.image} alt={menu.name} className="h-24 w-32 rounded-2xl object-cover" />
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-[0.13em] text-[var(--terracotta)]">Selected menu</p>
              <h1 className="mt-1 text-3xl font-semibold">{menu.name}</h1>
              <p className="mt-2 text-sm text-[var(--slate)]">{criteria.province} · {criteria.category} · Budget {rupiah(criteria.budget)}</p>
            </div>
            <div className="illustrative-badge">Illustrative data</div>
          </div>
          <div className="mt-6 flex gap-7">
            <button onClick={()=>setTab("combo")} className={`detail-tab ${tab==="combo"?"active":""}`}>Combo recommendations</button>
            <button onClick={()=>setTab("sustainability")} className={`detail-tab ${tab==="sustainability"?"active":""}`}>Sustainability analysis</button>
          </div>
        </div>
      </div>

      {tab==="combo" ? (
        <div className="mx-auto max-w-[1180px] px-5 py-10 lg:px-8">
          <div className="flex items-end justify-between">
            <div><p className="section-kicker">Complementary combinations</p><h2 className="mt-2 text-3xl font-semibold">Build around {menu.name}</h2></div>
          </div>
          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            {combos.map((combo,index)=>(
              <article key={combo.name} className="card overflow-hidden">
                <div className="grid grid-cols-3 gap-1 p-3">
                  {[menu.image,"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=400&q=80","https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=400&q=80"].map((src,i)=><img key={i} src={src} alt="" className="h-28 w-full rounded-xl object-cover" />)}
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold text-[var(--terracotta)]">Alternative {index+1}</p>
                  <h3 className="mt-2 text-xl font-semibold">{combo.name}</h3>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-[var(--slate)]">{combo.reason}</p>
                  <div className="mt-4 rounded-xl bg-[var(--ivory)] p-4">
                    <div className="flex justify-between text-sm"><span className="text-[var(--slate)]">Estimated HPP</span><b>{rupiah(combo.hpp)}</b></div>
                    <div className="mt-3 flex justify-between text-sm"><span className="text-[var(--slate)]">Selling price</span><b>{rupiah(combo.price)}</b></div>
                    <div className="mt-3 flex justify-between border-t border-[var(--beige)] pt-3 text-sm"><span className="text-[var(--slate)]">Gross profit</span><b className="text-[var(--teal)]">{rupiah(combo.price-combo.hpp)}</b></div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-[1180px] px-5 py-10 lg:px-8">
          <div className="mb-6"><p className="section-kicker">Four-dimension assessment</p><h2 className="mt-2 text-3xl font-semibold">Business sustainability</h2></div>
          <div className="grid gap-5 lg:grid-cols-2">
            <article className="card p-6">
              <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--terracotta)]/10 text-[var(--terracotta)]"><Store size={20}/></div><div><p className="text-xs font-bold text-[var(--slate)]">01 · ECONOMIC</p><h3 className="text-lg font-semibold">Financial feasibility</h3></div></div>
              <div className="mt-5">
                <div className="metric-row"><span className="text-sm text-[var(--slate)]">Initial capital</span><b>{rupiah(criteria.budget)}</b></div>
                <div className="metric-row"><span className="text-sm text-[var(--slate)]">Production cost / serving</span><b>{rupiah(menu.cost)}</b></div>
                <div className="metric-row"><span className="text-sm text-[var(--slate)]">Selling price</span><input className="assumption-input" type="number" value={Math.round(price)} onChange={e=>setPrice(Number(e.target.value)||0)} /></div>
                <div className="metric-row"><span className="text-sm text-[var(--slate)]">Fixed costs / month</span><input className="assumption-input" type="number" value={fixedCost} onChange={e=>setFixedCost(Number(e.target.value)||0)} /></div>
                <div className="metric-row"><span className="text-sm text-[var(--slate)]">Gross profit / serving</span><b className="text-[var(--teal)]">{rupiah(grossProfit)}</b></div>
                <div className="metric-row"><span className="text-sm text-[var(--slate)]">Gross margin</span><b>{margin.toFixed(1)}%</b></div>
                <div className="metric-row"><span className="text-sm text-[var(--slate)]">BEP</span><b>{bepUnits.toLocaleString("id-ID")} servings</b></div>
                <div className="metric-row"><span className="text-sm text-[var(--slate)]">Sales needed for target profit</span><b>{requiredUnits.toLocaleString("id-ID")} / month</b></div>
                <div className="metric-row"><span className="text-sm text-[var(--slate)]">Estimated monthly contribution</span><b>{rupiah(contribution)}</b></div>
              </div>
            </article>

            <article className="card p-6">
              <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--soft-gold)]/20 text-[#9b7a36]"><TrendingUp size={20}/></div><div><p className="text-xs font-bold text-[var(--slate)]">02 · MARKET</p><h3 className="text-lg font-semibold">Search-interest outlook</h3></div></div>
              <div className="mt-5 h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={forecast} margin={{top:10,right:10,left:-20,bottom:0}}>
                    <CartesianGrid stroke="#eee8df" vertical={false}/>
                    <XAxis dataKey="month" tick={{fontSize:12}} axisLine={false} tickLine={false}/>
                    <YAxis tick={{fontSize:12}} axisLine={false} tickLine={false}/>
                    <Tooltip />
                    <Line type="monotone" dataKey="historical" stroke="#243247" strokeWidth={3} dot={{r:3}} name="Historical" />
                    <Line type="monotone" dataKey="forecast" stroke="#C8795A" strokeWidth={3} strokeDasharray="5 5" dot={{r:3}} name="Illustrative forecast" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-3 text-xs leading-5 text-[var(--slate)]">Google Trends values indicate relative search interest, not actual customers or guaranteed demand.</p>
            </article>

            <article className="card p-6">
              <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--teal)]/10 text-[var(--teal)]"><ShieldCheck size={20}/></div><div><p className="text-xs font-bold text-[var(--slate)]">03 · OPERATIONAL</p><h3 className="text-lg font-semibold">Cost resilience</h3></div></div>
              <div className="mt-5 grid grid-cols-4 gap-2">
                {[0,10,20,30].map(pct=>{const newCost=menu.cost*(1+pct/100);return <div key={pct} className="rounded-xl bg-[var(--ivory)] p-3 text-center"><p className="text-[10px] font-bold text-[var(--slate)]">{pct===0?"Baseline":`+${pct}%`}</p><p className="mt-2 text-sm font-bold">{rupiah(newCost)}</p><p className="mt-1 text-[10px] text-[var(--slate)]">HPP</p></div>;})}
              </div>
              <div className="mt-5 rounded-xl border border-[var(--beige)] p-4"><p className="text-sm font-bold">Key ingredient sensitivity</p><p className="mt-2 text-sm leading-6 text-[var(--slate)]">Illustrative scenario analysis: 10–30% ingredient increases should be recalculated from historical ingredient-price datasets.</p></div>
            </article>

            <article className="card p-6">
              <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--teal)]/10 text-[var(--teal)]"><Leaf size={20}/></div><div><p className="text-xs font-bold text-[var(--slate)]">04 · ENVIRONMENTAL</p><h3 className="text-lg font-semibold">Resource efficiency</h3></div></div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[["Ingredient variety","Moderate"],["Shared ingredients","Potential"],["Local sourcing","To verify"]].map(([a,b])=><div key={a} className="rounded-xl bg-[var(--ivory)] p-4"><p className="text-xs text-[var(--slate)]">{a}</p><p className="mt-2 font-bold">{b}</p></div>)}
              </div>
              <p className="mt-5 text-sm leading-6 text-[var(--slate)]">Environmental estimates require sufficient recipe, ingredient sourcing, and waste assumptions. This preview makes no carbon-emission claims.</p>
            </article>
          </div>

          <aside className="mt-5 rounded-[20px] bg-[var(--navy)] p-6 text-white md:p-8">
            <div className="grid gap-6 md:grid-cols-[1fr_260px]">
              <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--soft-gold)]">Overall assessment</p><h3 className="mt-2 text-2xl font-semibold">Strong market positioning with financial discipline required</h3><p className="mt-3 max-w-[700px] text-sm leading-7 text-white/70">Strength: regional identity and recognizable demand. Main risks: fixed-cost burden, ingredient volatility, and uncertain regional competition. These estimates require actual Colab datasets and user assumptions.</p></div>
              <div className="rounded-2xl bg-white/8 p-5"><p className="text-xs text-white/60">Monthly fixed-cost coverage</p><p className="mt-2 text-3xl font-semibold">{rupiah(fixedCost)}</p><div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[68%] rounded-full bg-[var(--soft-gold)]"/></div></div>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

function Footer() {
  return (
    <footer id="methodology" className="border-t border-[var(--beige)] bg-white">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-4 px-5 py-8 text-sm text-[var(--slate)] md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-2"><BadgeCheck size={16} className="text-[var(--teal)]"/><span>Results are estimates based on available datasets and assumptions.</span></div>
        <span>© 2026 Kulineria UMKM Intelligence</span>
      </div>
    </footer>
  );
}
