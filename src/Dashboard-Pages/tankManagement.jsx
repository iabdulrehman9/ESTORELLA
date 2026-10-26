import React, { useState } from "react";
import {
  Droplets,
  Plus,
  Download,
  Upload,
  Eye,
  BarChart2,
  AlertTriangle,
  CheckCircle,
  Calculator,
  ChevronDown,
} from "lucide-react";

const TABS = ["Tank Overview", "Add / Edit Tank", "Strapping Table", "Tank Dip Readings", "Stock Ledger"];

// ── Sample data ────────────────────────────────────────────────────────────────
const tanks = [
  {
    code: "UST-01", fuel: "PMG Petrol", fuelColor: "green",
    capacity: 16700, deadStock: 800, safeFill: 15000,
    bookStock: 12450, lastDip: "Today 08:00", variance: "-0.12%", status: "ACTIVE",
  },
  {
    code: "UST-02", fuel: "HSD Diesel", fuelColor: "blue",
    capacity: 10000, deadStock: 500, safeFill: 9000,
    bookStock: 8200, lastDip: "Today 08:05", variance: "+0.08%", status: "ACTIVE",
  },
  {
    code: "UST-03", fuel: "HOBC Super", fuelColor: "purple",
    capacity: 5000, deadStock: 300, safeFill: 4500,
    bookStock: 950, lastDip: "Today 07:55", variance: "0.00%", status: "ACTIVE",
  },
];

// Strapping table for PMG
const strappingData = Array.from({ length: 20 }, (_, i) => ({
  dip: (i + 1) * 10,
  liters: Math.round((i + 1) * 10 * 8.35),
}));

const previousDips = [
  { date: "26 Oct 08:00", tank: "UST-01", dipCm: 148, liters: 12450, temp: 28.5, vcf: 0.9978, corrected: 12424, usable: 11624, book: 12465, variance: "-0.12%", measuredBy: "Tariq", ok: true },
  { date: "25 Oct 20:00", tank: "UST-01", dipCm: 164, liters: 13724, temp: 27.0, vcf: 0.9982, corrected: 13699, usable: 12899, book: 13750, variance: "-0.19%", measuredBy: "Kamran", ok: true },
  { date: "25 Oct 08:00", tank: "UST-01", dipCm: 130, liters: 10855, temp: 29.0, vcf: 0.9975, corrected: 10828, usable: 10028, book: 10830, variance: "+0.03%", measuredBy: "Tariq", ok: true },
];

const stockLedger = [
  { date: "26 Oct", opening: 7450, purchases: 5000, sales: 1350, adj: 0, closing: 11100, avco: 265.00 },
  { date: "25 Oct", opening: 9200, purchases: 0, sales: 1750, adj: 0, closing: 7450, avco: 264.50 },
  { date: "24 Oct", opening: 4800, purchases: 5000, sales: 600, adj: 0, closing: 9200, avco: 264.80 },
  { date: "23 Oct", opening: 6500, purchases: 0, sales: 1700, adj: 0, closing: 4800, avco: 265.00 },
];

function FuelBadge({ fuel, color }) {
  const map = { green: "bg-green-100 text-green-700", blue: "bg-blue-100 text-blue-700", purple: "bg-purple-100 text-purple-700" };
  return <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${map[color]}`}>{fuel}</span>;
}

export default function TankManagement() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedTank, setSelectedTank] = useState("UST-01");
  const [dipCalc, setDipCalc] = useState("");
  const [calcResult, setCalcResult] = useState(null);
  const [dipForm, setDipForm] = useState({
    tank: "UST-01", dipCm: "", temp: "28.5",
  });

  // Auto-computed dip values
  const computedLiters = dipForm.dipCm ? Math.round(parseFloat(dipForm.dipCm) * 8.35) : null;
  const vcf = dipForm.temp ? (1 - 0.00065 * (parseFloat(dipForm.temp) - 15)).toFixed(4) : null;
  const correctedLiters = computedLiters && vcf ? Math.round(computedLiters * parseFloat(vcf)) : null;
  const selectedTankData = tanks.find(t => t.code === dipForm.tank);
  const usableLiters = correctedLiters && selectedTankData ? correctedLiters - selectedTankData.deadStock : null;
  const bookStock = selectedTankData ? selectedTankData.bookStock : null;
  const variancePct = correctedLiters && bookStock ? (((correctedLiters - bookStock) / bookStock) * 100).toFixed(3) : null;
  const varianceHigh = variancePct && Math.abs(parseFloat(variancePct)) > 0.25;

  function handleDipCalc() {
    const cm = parseFloat(dipCalc);
    if (!isNaN(cm)) {
      const nearest = strappingData.find(r => r.dip >= cm) || strappingData[strappingData.length - 1];
      setCalcResult(nearest.liters);
    }
  }

  // Tank overview card
  function TankCard({ tank }) {
    const usable = tank.bookStock - tank.deadStock;
    const pct = Math.min(100, Math.round((tank.bookStock / tank.capacity) * 100));
    const isLow = pct < 15;
    const isOk = Math.abs(parseFloat(tank.variance)) <= 0.25;

    return (
      <div className={`bg-white rounded-xl shadow-sm border-2 p-5 space-y-4 ${isLow ? "border-red-200" : "border-gray-100"}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-800 text-lg">{tank.code}</span>
            <FuelBadge fuel={tank.fuel} color={tank.fuelColor} />
          </div>
          <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium">{tank.status}</span>
        </div>

        {/* Visual tank gauge */}
        <div className="flex items-end gap-4">
          <div className="relative w-14 h-28 bg-gray-100 rounded-b-full rounded-t-lg border-2 border-gray-200 overflow-hidden">
            <div
              className={`absolute bottom-0 left-0 right-0 transition-all rounded-b-full ${isLow ? "bg-red-400" : pct < 40 ? "bg-amber-400" : "bg-blue-400"}`}
              style={{ height: `${pct}%` }}
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-white/30 rounded-full"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-bold text-white drop-shadow">{pct}%</span>
            </div>
          </div>
          <div className="flex-1 space-y-1.5 text-xs text-gray-600">
            <div className="flex justify-between"><span className="text-gray-400">Capacity</span><span>{tank.capacity.toLocaleString()} L</span></div>
            <div className="flex justify-between"><span className="text-gray-400">Dead Stock</span><span>{tank.deadStock.toLocaleString()} L</span></div>
            <div className="flex justify-between"><span className="text-gray-400">Safe Fill</span><span>{tank.safeFill.toLocaleString()} L</span></div>
            <div className="flex justify-between font-semibold"><span className="text-gray-600">Book Stock</span><span className="text-gray-900">{tank.bookStock.toLocaleString()} L</span></div>
            <div className="flex justify-between"><span className="text-gray-400">Usable</span><span className="text-blue-700 font-medium">{usable.toLocaleString()} L</span></div>
          </div>
        </div>

        <div className="pt-1 border-t border-gray-100 space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-500">Last Dip</span>
            <span className="text-gray-700">{tank.lastDip}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500">Variance</span>
            <div className="flex items-center gap-1">
              <span className={isOk ? "text-green-600 font-medium" : "text-red-600 font-medium"}>{tank.variance}</span>
              {isOk ? <CheckCircle size={12} className="text-green-500" /> : <AlertTriangle size={12} className="text-red-500" />}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={() => setActiveTab(4)} className="flex-1 text-xs py-1.5 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1">
            <Eye size={12} /> Ledger
          </button>
          <button onClick={() => { setDipForm(f => ({ ...f, tank: tank.code })); setActiveTab(3); }} className="flex-1 text-xs py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-1">
            <Plus size={12} /> Add Dip
          </button>
          <button onClick={() => setActiveTab(2)} className="flex-1 text-xs py-1.5 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1">
            <BarChart2 size={12} /> Strapping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <Droplets className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Tank Management</h1>
            <p className="text-sm text-gray-500">Underground storage tank monitoring & dip management</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus size={16} /> Add Tank
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white border border-gray-200 rounded-xl p-1 overflow-x-auto">
        {TABS.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-all ${
              activeTab === i ? "bg-blue-600 text-white shadow-sm" : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── Tab 0: Tank Overview ── */}
      {activeTab === 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tanks.map(tank => <TankCard key={tank.code} tank={tank} />)}
        </div>
      )}

      {/* ── Tab 1: Add / Edit Tank ── */}
      {activeTab === 1 && (
        <div className="max-w-xl bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
          <h2 className="font-semibold text-gray-800 mb-2">Add / Edit Tank</h2>
          {[
            { label: "Tank Code", placeholder: "UST-04" },
            { label: "Tank Label", placeholder: "Underground Tank 4" },
          ].map(f => (
            <div key={f.label}>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
              <input placeholder={f.placeholder} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Fuel Type</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              {["PMG Petrol", "HSD Diesel", "HOBC Super"].map(f => <option key={f}>{f}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Capacity (L)", placeholder: "10000" },
              { label: "Dead Stock (L)", placeholder: "800" },
              { label: "Safe Fill (L)", placeholder: "9000" },
            ].map(f => (
              <div key={f.label}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
                <input type="number" placeholder={f.placeholder} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            ))}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              {["ACTIVE", "INACTIVE", "UNDER MAINTENANCE", "SEALED"].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg text-sm transition-colors">
            Save Tank
          </button>
        </div>
      )}

      {/* ── Tab 2: Strapping Table ── */}
      {activeTab === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <h2 className="font-semibold text-gray-800">Strapping Table</h2>
                <select
                  value={selectedTank}
                  onChange={e => setSelectedTank(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {tanks.map(t => <option key={t.code}>{t.code} — {t.fuel}</option>)}
                </select>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-1.5 text-sm text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50">
                  <Upload size={14} /> Import CSV
                </button>
                <button className="flex items-center gap-1.5 text-sm text-blue-600 border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-50">
                  <Plus size={14} /> Add Row
                </button>
              </div>
            </div>
            <div className="max-h-[400px] overflow-y-auto">
              <table className="w-full">
                <thead className="sticky top-0">
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">#</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Dip (cm)</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Calibrated Volume (L)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {strappingData.map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-5 py-2.5 text-xs text-gray-400">{i + 1}</td>
                      <td className="px-5 py-2.5 font-mono text-gray-700">{row.dip}</td>
                      <td className="px-5 py-2.5 font-mono text-gray-700">{row.liters.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Dip Calculator */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-4 h-fit">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold text-gray-800">Dip to Liters Lookup</h3>
            </div>
            <p className="text-xs text-gray-500">Enter dip depth in cm to compute calibrated volume.</p>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Dip Depth (cm)</label>
              <input
                type="number"
                value={dipCalc}
                onChange={e => setDipCalc(e.target.value)}
                placeholder="e.g. 125"
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button onClick={handleDipCalc} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg text-sm transition-colors">
              Compute Liters
            </button>
            {calcResult !== null && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
                <p className="text-xs text-blue-600 font-medium">Computed Volume</p>
                <p className="text-2xl font-bold text-blue-800 mt-1">{calcResult.toLocaleString()} L</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Tab 3: Tank Dip Readings ── */}
      {activeTab === 3 && (
        <div className="space-y-5">
          {varianceHigh && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-red-800">
                <p className="font-semibold">⚠️ High Variance Detected — {variancePct}%</p>
                <p>Variance exceeds ±0.25% threshold. Please verify measurement and recheck before submitting.</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
              <h2 className="font-semibold text-gray-800">Record New Dip Reading</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Select Tank</label>
                <select
                  value={dipForm.tank}
                  onChange={e => setDipForm(f => ({ ...f, tank: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {tanks.map(t => <option key={t.code} value={t.code}>{t.code} — {t.fuel}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Dip Depth (cm) <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    value={dipForm.dipCm}
                    onChange={e => setDipForm(f => ({ ...f, dipCm: e.target.value }))}
                    placeholder="e.g. 148"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Fuel Temperature (°C)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={dipForm.temp}
                    onChange={e => setDipForm(f => ({ ...f, temp: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Computed fields */}
              {[
                { label: "Computed Liters (from strapping)", value: computedLiters ? `${computedLiters.toLocaleString()} L` : "—" },
                { label: "VCF Factor (auto-computed)", value: vcf || "—" },
                { label: "Temp-Corrected Liters", value: correctedLiters ? `${correctedLiters.toLocaleString()} L` : "—" },
                { label: "Usable Liters (− dead stock)", value: usableLiters ? `${usableLiters.toLocaleString()} L` : "—" },
                { label: "Book Stock (from ledger)", value: bookStock ? `${bookStock.toLocaleString()} L` : "—", gray: true },
              ].map(f => (
                <div key={f.label} className={`rounded-lg px-3 py-2.5 text-sm flex justify-between items-center ${f.gray ? "bg-gray-50" : "bg-blue-50"}`}>
                  <span className="text-gray-600">{f.label}</span>
                  <span className={`font-semibold ${f.gray ? "text-gray-700" : "text-blue-800"}`}>{f.value}</span>
                </div>
              ))}

              {/* Variance */}
              <div className={`rounded-lg px-3 py-2.5 text-sm flex justify-between items-center ${varianceHigh ? "bg-red-50 border border-red-200" : "bg-green-50"}`}>
                <span className="text-gray-600">Variance</span>
                <span className={`font-bold ${varianceHigh ? "text-red-700" : "text-green-700"}`}>
                  {variancePct !== null ? `${variancePct}%` : "—"}
                  {varianceHigh && " ⚠️"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Measured By</label>
                  <input placeholder="e.g. Tariq Ahmed" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes</label>
                  <input placeholder="Optional notes..." className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>

              <button className={`w-full font-medium py-2.5 rounded-lg text-sm transition-colors text-white ${varianceHigh ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700"}`}>
                {varianceHigh ? "⚠️ Submit Despite High Variance" : "Save Dip Reading"}
              </button>
            </div>

            {/* Previous dips */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-800">Previous Dip Readings</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      {["Date", "Dip cm", "Liters", "Corr. L", "Usable", "Var %", "By"].map(h => (
                        <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {previousDips.map((d, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="px-3 py-2.5 text-gray-500 whitespace-nowrap">{d.date}</td>
                        <td className="px-3 py-2.5 font-mono text-gray-700">{d.dipCm}</td>
                        <td className="px-3 py-2.5 font-mono text-gray-700">{d.liters.toLocaleString()}</td>
                        <td className="px-3 py-2.5 font-mono text-gray-700">{d.corrected.toLocaleString()}</td>
                        <td className="px-3 py-2.5 font-mono text-gray-700">{d.usable.toLocaleString()}</td>
                        <td className="px-3 py-2.5">
                          <span className={`font-medium ${d.ok ? "text-green-600" : "text-red-600"}`}>{d.variance}</span>
                        </td>
                        <td className="px-3 py-2.5 text-gray-600">{d.measuredBy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Tab 4: Stock Ledger ── */}
      {activeTab === 4 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 className="font-semibold text-gray-800">Stock Ledger</h2>
              <select className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                {tanks.map(t => <option key={t.code}>{t.code} — {t.fuel}</option>)}
              </select>
            </div>
            <button className="flex items-center gap-1.5 text-sm text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50">
              <Download size={14} /> Export
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {["Date", "Opening (L)", "Purchases (L)", "Sales (L)", "Adjustments", "Closing (L)", "AVCO Cost (₨/L)"].map(h => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {stockLedger.map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-700">{row.date}</td>
                    <td className="px-5 py-4 text-gray-600 font-mono">{row.opening.toLocaleString()}</td>
                    <td className="px-5 py-4 text-green-600 font-mono font-medium">+{row.purchases.toLocaleString()}</td>
                    <td className="px-5 py-4 text-red-600 font-mono font-medium">-{row.sales.toLocaleString()}</td>
                    <td className="px-5 py-4 text-gray-500 font-mono">{row.adj === 0 ? "—" : row.adj}</td>
                    <td className="px-5 py-4 font-bold text-gray-900 font-mono">{row.closing.toLocaleString()}</td>
                    <td className="px-5 py-4 font-mono text-blue-700">₨ {row.avco.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
