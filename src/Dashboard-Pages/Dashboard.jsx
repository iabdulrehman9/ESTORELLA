import React, { useState, useEffect } from "react";
import {
  Bell,
  Search,
  CalendarDays,
  AlertTriangle,
  X,
  Zap,
  TrendingUp,
  TrendingDown,
  Droplets,
  Banknote,
  Users,
  Clock,
  CheckCircle,
  ShoppingCart,
  Truck,
  DollarSign,
  RefreshCw,
  FileCheck,
  ChevronRight,
  Gauge,
} from "lucide-react";

// ─── helpers ──────────────────────────────────────────────────────────────────
function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}

function KpiCard({ icon: Icon, iconColor, label, value, subLabel, dotColor, bgDot }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col gap-2 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</span>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${bgDot || "bg-blue-50"}`}>
          <Icon size={16} className={iconColor || "text-blue-600"} />
        </div>
      </div>
      <div className="text-2xl font-bold text-gray-800">{value}</div>
      <div className="flex items-center gap-1.5">
        <span className={`w-2 h-2 rounded-full ${dotColor || "bg-green-400"}`}></span>
        <span className="text-xs text-gray-500">{subLabel}</span>
      </div>
    </div>
  );
}

// ─── main component ────────────────────────────────────────────────────────────
export default function Dashboard() {
  const [alertDismissed, setAlertDismissed] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const dateStr = now.toLocaleDateString("en-PK", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  const alerts = [
    "⚠️ PMG Stock LOW — UST-01 at 7,200 L (below threshold)",
    "💳 Overdue Udhar — 3 customers exceeded 30-day credit limit",
    "💵 Cash Variance — Morning shift short ₨ 1,200",
  ];

  const quickActions = [
    { label: "Update Fuel Rates", icon: Tags2, color: "bg-blue-600 hover:bg-blue-700" },
    { label: "Record Delivery", icon: Truck, color: "bg-indigo-600 hover:bg-indigo-700" },
    { label: "Start Shift", icon: Clock, color: "bg-green-600 hover:bg-green-700" },
    { label: "Close Shift", icon: CheckCircle, color: "bg-orange-600 hover:bg-orange-700" },
    { label: "Customer Payment", icon: Users, color: "bg-teal-600 hover:bg-teal-700" },
    { label: "Enter Expense", icon: Banknote, color: "bg-pink-600 hover:bg-pink-700" },
    { label: "Reconcile Inventory", icon: RefreshCw, color: "bg-purple-600 hover:bg-purple-700" },
    { label: "Close Business Day", icon: FileCheck, color: "bg-red-600 hover:bg-red-700" },
  ];

  const kpiTop = [
    {
      icon: Banknote, iconColor: "text-orange-600", bgDot: "bg-orange-50",
      label: "Cash At Risk", value: "₨ 47,500", subLabel: "Within safe limit (< ₨50k)", dotColor: "bg-orange-400",
    },
    {
      icon: Droplets, iconColor: "text-blue-600", bgDot: "bg-blue-50",
      label: "Wet Stock PMG", value: "12,450 L", subLabel: "UST-01 — 74.5% capacity", dotColor: "bg-blue-400",
    },
    {
      icon: Droplets, iconColor: "text-green-600", bgDot: "bg-green-50",
      label: "Wet Stock HSD", value: "8,200 L", subLabel: "UST-02 — 82% capacity", dotColor: "bg-green-400",
    },
    {
      icon: TrendingUp, iconColor: "text-emerald-600", bgDot: "bg-emerald-50",
      label: "Realized Gross Margin", value: "₨ 28,400", subLabel: "12.3% margin today", dotColor: "bg-emerald-400",
    },
  ];

  const kpiBottom = [
    {
      icon: Gauge, iconColor: "text-green-600", bgDot: "bg-green-50",
      label: "7-Day Variance %", value: "-0.18%", subLabel: "Within ±0.25% threshold", dotColor: "bg-green-400",
    },
    {
      icon: Users, iconColor: "text-purple-600", bgDot: "bg-purple-50",
      label: "Active Receivables", value: "₨ 3,42,000", subLabel: "23 accounts outstanding", dotColor: "bg-purple-400",
    },
    {
      icon: Clock, iconColor: "text-amber-600", bgDot: "bg-amber-50",
      label: "Open Shifts", value: "2", subLabel: "Morning & Afternoon active", dotColor: "bg-amber-400",
    },
    {
      icon: CheckCircle, iconColor: "text-red-600", bgDot: "bg-red-50",
      label: "Pending Approvals", value: "3", subLabel: "Awaiting manager action", dotColor: "bg-red-400",
    },
  ];

  const recentSales = [
    { time: "09:12", nozzle: "P1-A", fuel: "PMG", liters: "25.00", method: "Cash", amount: "₨ 7,125" },
    { time: "09:28", nozzle: "P2-A", fuel: "HSD", liters: "50.00", method: "Card", amount: "₨ 14,500" },
    { time: "09:45", nozzle: "P1-B", fuel: "PMG", liters: "10.00", method: "Udhar", amount: "₨ 2,850" },
    { time: "10:02", nozzle: "P2-B", fuel: "HSD", liters: "30.00", method: "Cash", amount: "₨ 8,700" },
    { time: "10:20", nozzle: "P1-A", fuel: "PMG", liters: "15.50", method: "Cash", amount: "₨ 4,418" },
  ];

  const tanks = [
    { code: "UST-01", fuel: "PMG Petrol", capacity: 16700, current: 12450, status: "NORMAL" },
    { code: "UST-02", fuel: "HSD Diesel", capacity: 10000, current: 8200, status: "NORMAL" },
    { code: "UST-03", fuel: "HOBC Super", capacity: 5000, current: 950, status: "LOW" },
  ];

  const timeline = [
    { time: "06:00", icon: "🌅", text: "Morning shift started by Tariq Ahmed", type: "info" },
    { time: "07:30", icon: "🚛", text: "PMG delivery received — 5,000 L @ ₨265/L from PSO", type: "success" },
    { time: "08:00", icon: "📏", text: "Tank dip recorded — UST-01: 12,450 L | UST-02: 8,200 L", type: "info" },
    { time: "09:15", icon: "💵", text: "Cash deposit to Safe — ₨25,000 from Forecourt Float", type: "info" },
    { time: "10:45", icon: "⚠️", text: "Variance alert — Nozzle P2-B shows -0.8L vs electric reading", type: "warning" },
    { time: "11:20", icon: "✅", text: "Rate change approved — PMG ₨282 → ₨285 effective now", type: "success" },
    { time: "12:00", icon: "🔄", text: "Afternoon shift started by Kamran Malik", type: "info" },
  ];

  const gpSales = [
    { fuel: "PMG Petrol", liters: 850, rate: 285, revenue: 242250, avco: 265, cogs: 225250, gp: 17000 },
    { fuel: "HSD Diesel", liters: 620, rate: 290, revenue: 179800, avco: 272, cogs: 168640, gp: 11160 },
    { fuel: "HOBC Super", liters: 45, rate: 310, revenue: 13950, avco: 288, cogs: 12960, gp: 990 },
  ];

  const totalGP = gpSales.reduce((a, r) => ({ revenue: a.revenue + r.revenue, cogs: a.cogs + r.cogs, gp: a.gp + r.gp }), { revenue: 0, cogs: 0, gp: 0 });

  return (
    <div className="p-6 space-y-5 bg-gray-50 min-h-screen">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            {getGreeting()}, Ali 👋
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">{dateStr} | PST</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-9 pr-4 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-48"
            />
          </div>
          <button className="relative p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">3</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-600">
            <CalendarDays className="w-4 h-4" />
            Today
          </button>
        </div>
      </div>

      {/* Alert Banner */}
      {!alertDismissed && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-800 mb-1">⚡ Live Alerts — Action Required</p>
                <ul className="space-y-1">
                  {alerts.map((a, i) => (
                    <li key={i} className="text-sm text-red-700">{a}</li>
                  ))}
                </ul>
              </div>
            </div>
            <button onClick={() => setAlertDismissed(true)} className="text-red-400 hover:text-red-600 transition-colors flex-shrink-0">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {quickActions.map((qa, i) => {
          const Icon = qa.icon;
          return (
            <button
              key={i}
              className={`${qa.color} text-white rounded-xl py-3 px-2 flex flex-col items-center gap-2 transition-all hover:shadow-md hover:-translate-y-0.5`}
            >
              <Icon size={18} />
              <span className="text-[10px] font-semibold text-center leading-tight">{qa.label}</span>
            </button>
          );
        })}
      </div>

      {/* KPI Grid — Top Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiTop.map((kpi, i) => <KpiCard key={i} {...kpi} />)}
      </div>

      {/* KPI Grid — Bottom Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiBottom.map((kpi, i) => <KpiCard key={i} {...kpi} />)}
      </div>

      {/* GP Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Realized GP */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
            <h3 className="font-semibold text-gray-800">Realized Gross Profit Today</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50">
                  {["Fuel", "Sold (L)", "Rate", "Revenue", "AVCO", "COGS", "Gross Profit"].map(h => (
                    <th key={h} className="px-2 py-2 text-left font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {gpSales.map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-2 py-2.5 font-medium text-gray-700 whitespace-nowrap">{row.fuel}</td>
                    <td className="px-2 py-2.5 text-gray-600">{row.liters}</td>
                    <td className="px-2 py-2.5 text-gray-600">₨{row.rate}</td>
                    <td className="px-2 py-2.5 text-gray-600">₨{row.revenue.toLocaleString()}</td>
                    <td className="px-2 py-2.5 text-gray-600">₨{row.avco}</td>
                    <td className="px-2 py-2.5 text-gray-600">₨{row.cogs.toLocaleString()}</td>
                    <td className="px-2 py-2.5 font-semibold text-green-700">₨{row.gp.toLocaleString()}</td>
                  </tr>
                ))}
                <tr className="bg-green-50 font-semibold">
                  <td className="px-2 py-2.5 text-gray-700">Total</td>
                  <td className="px-2 py-2.5 text-gray-700">{gpSales.reduce((a, r) => a + r.liters, 0)}</td>
                  <td></td>
                  <td className="px-2 py-2.5 text-gray-700">₨{totalGP.revenue.toLocaleString()}</td>
                  <td></td>
                  <td className="px-2 py-2.5 text-gray-700">₨{totalGP.cogs.toLocaleString()}</td>
                  <td className="px-2 py-2.5 text-green-700">₨{totalGP.gp.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Potential Stock Margin */}
        <div className="bg-white rounded-xl shadow-sm border-2 border-amber-300 p-5">
          <div className="flex items-start gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-800">Potential Stock Margin</h3>
              <p className="text-xs text-amber-600 font-medium">Estimate Only — NOT Realized Profit</p>
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4 text-xs text-amber-800">
            ⚠️ This is an estimate only. It will only be realized when fuel is actually sold. Do NOT record this as profit.
          </div>
          <div className="space-y-3">
            {[
              { fuel: "PMG Petrol", remaining: 11600, rate: 285, avco: 265 },
              { fuel: "HSD Diesel", remaining: 7580, rate: 290, avco: 272 },
              { fuel: "HOBC Super", remaining: 905, rate: 310, avco: 288 },
            ].map((r, i) => {
              const potential = r.remaining * (r.rate - r.avco);
              return (
                <div key={i} className="bg-amber-50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{r.fuel}</span>
                    <span className="text-sm font-bold text-amber-700">₨{potential.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    {r.remaining.toLocaleString()} L × (₨{r.rate} − ₨{r.avco}) = ₨{potential.toLocaleString()} potential
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sales + Tank Levels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Sales */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Recent Sales</h3>
            <button className="text-xs text-blue-600 hover:underline flex items-center gap-1">
              View All <ChevronRight size={14} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50">
                  {["Time", "Nozzle", "Fuel", "Liters", "Method", "Amount"].map(h => (
                    <th key={h} className="px-2 py-2 text-left font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentSales.map((s, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-2 py-2.5 text-gray-500 font-mono">{s.time}</td>
                    <td className="px-2 py-2.5 font-medium text-gray-700">{s.nozzle}</td>
                    <td className="px-2 py-2.5">
                      <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-medium ${
                        s.fuel === "PMG" ? "bg-green-100 text-green-700" :
                        s.fuel === "HSD" ? "bg-blue-100 text-blue-700" :
                        "bg-purple-100 text-purple-700"
                      }`}>{s.fuel}</span>
                    </td>
                    <td className="px-2 py-2.5 text-gray-600">{s.liters} L</td>
                    <td className="px-2 py-2.5">
                      <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-medium ${
                        s.method === "Cash" ? "bg-green-100 text-green-700" :
                        s.method === "Card" ? "bg-blue-100 text-blue-700" :
                        "bg-red-100 text-red-700"
                      }`}>{s.method}</span>
                    </td>
                    <td className="px-2 py-2.5 font-semibold text-gray-800">{s.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tank Levels */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Tank Levels</h3>
            <button className="text-xs text-blue-600 hover:underline flex items-center gap-1">
              Manage <ChevronRight size={14} />
            </button>
          </div>
          <div className="space-y-4">
            {tanks.map((tank, i) => {
              const pct = Math.round((tank.current / tank.capacity) * 100);
              const isLow = tank.status === "LOW";
              return (
                <div key={i} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-700">{tank.code}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                        tank.fuel.includes("PMG") ? "bg-green-100 text-green-700" :
                        tank.fuel.includes("HSD") ? "bg-blue-100 text-blue-700" :
                        "bg-purple-100 text-purple-700"
                      }`}>{tank.fuel}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{tank.current.toLocaleString()} / {tank.capacity.toLocaleString()} L</span>
                      <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-medium ${
                        isLow ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                      }`}>{tank.status}</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all ${
                        pct < 20 ? "bg-red-500" : pct < 40 ? "bg-amber-500" : "bg-blue-500"
                      }`}
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>{pct}% full</span>
                    <span>Usable: {(tank.current - 800).toLocaleString()} L</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h3 className="font-semibold text-gray-800 mb-4">Today's Activity Timeline</h3>
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gray-100"></div>
          <div className="space-y-3">
            {timeline.map((event, i) => (
              <div key={i} className="flex items-start gap-4 pl-2">
                <div className="relative z-10 flex-shrink-0 w-8 h-8 rounded-full bg-gray-50 border-2 border-gray-100 flex items-center justify-center text-sm">
                  {event.icon}
                </div>
                <div className="flex-1 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-gray-400">{event.time}</span>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      event.type === "success" ? "bg-green-500" :
                      event.type === "warning" ? "bg-amber-500" :
                      "bg-blue-500"
                    }`}></span>
                  </div>
                  <p className="text-sm text-gray-700 mt-0.5">{event.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

// stub icon used inline
function Tags2(props) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 5H2v7l6.29 6.29a1 1 0 0 0 1.41 0l6.59-6.59a1 1 0 0 0 0-1.41z"/><path d="M6 9.01V9"/><path d="m15 5 6.3 6.3a1 1 0 0 1 0 1.4L17 17"/>
    </svg>
  );
}
