import React, { useState } from "react";
import {
  Tags,
  AlertTriangle,
  CheckCircle,
  Clock,
  Plus,
  Filter,
  Download,
  Upload,
  Eye,
  XCircle,
  Calendar,
  Info,
} from "lucide-react";

const TABS = [
  "Current Rates",
  "Change Rate",
  "Scheduled Rates",
  "Rate History",
  "OMC Announcements",
];

const currentRates = [
  { fuel: "PMG Petrol", rate: "285.00", previous: "282.00", since: "26 Oct 2026 11:20", status: "ACTIVE" },
  { fuel: "HSD Diesel", rate: "290.00", previous: "288.00", since: "24 Oct 2026 08:00", status: "ACTIVE" },
  { fuel: "HOBC Super", rate: "310.00", previous: "308.00", since: "22 Oct 2026 09:00", status: "ACTIVE" },
];

const scheduledRates = [
  { fuel: "PMG Petrol", newRate: "288.00", effectiveAt: "27 Oct 2026 00:00", status: "SCHEDULED", authorizedBy: "Ali Hassan", id: 1 },
  { fuel: "HSD Diesel", newRate: "293.00", effectiveAt: "28 Oct 2026 06:00", status: "PENDING_APPROVAL", authorizedBy: "—", id: 2 },
];

const rateHistory = [
  { date: "26 Oct 2026", fuel: "PMG Petrol", old: "282.00", new: "285.00", changedBy: "Ali Hassan", approvedBy: "Ali Hassan", reason: "OMC circular #2026-10-A" },
  { date: "24 Oct 2026", fuel: "HSD Diesel", old: "288.00", new: "290.00", changedBy: "Tariq Ahmed", approvedBy: "Ali Hassan", reason: "PSO weekly price revision" },
  { date: "22 Oct 2026", fuel: "HOBC Super", old: "308.00", new: "310.00", changedBy: "Ali Hassan", approvedBy: "Ali Hassan", reason: "OGRA notification" },
  { date: "19 Oct 2026", fuel: "PMG Petrol", old: "280.00", new: "282.00", changedBy: "Ali Hassan", approvedBy: "Ali Hassan", reason: "Fortnightly revision" },
  { date: "15 Oct 2026", fuel: "HSD Diesel", old: "285.00", new: "288.00", changedBy: "Tariq Ahmed", approvedBy: "Ali Hassan", reason: "OGRA approved" },
];

const omcAnnouncements = [
  { date: "26 Oct 2026", omc: "PSO", fuel: "PMG Petrol", rate: "285.00", refNo: "PSO-2026-1026", doc: "circular.pdf", enteredBy: "Ali Hassan" },
  { date: "24 Oct 2026", omc: "PSO", fuel: "HSD Diesel", rate: "290.00", refNo: "PSO-2026-1024", doc: "—", enteredBy: "Tariq Ahmed" },
  { date: "22 Oct 2026", omc: "Shell", fuel: "HOBC Super", rate: "310.00", refNo: "SHELL-1022", doc: "hobc-notice.pdf", enteredBy: "Ali Hassan" },
];

function StatusBadge({ status }) {
  const map = {
    ACTIVE: "bg-green-100 text-green-700",
    SCHEDULED: "bg-blue-100 text-blue-700",
    PENDING_APPROVAL: "bg-amber-100 text-amber-700",
    EXPIRED: "bg-gray-100 text-gray-500",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${map[status] || "bg-gray-100 text-gray-600"}`}>
      {status.replace("_", " ")}
    </span>
  );
}

export default function RateManagement() {
  const [activeTab, setActiveTab] = useState(0);
  const [form, setForm] = useState({
    fuelType: "PMG Petrol",
    currentRate: "285.00",
    newRate: "",
    effectiveFrom: "",
    rateType: "retail",
    reason: "",
    omcRef: "",
    document: null,
  });
  const [scheduled, setScheduled] = useState(scheduledRates);
  const [historyFuelFilter, setHistoryFuelFilter] = useState("All");
  const [submitted, setSubmitted] = useState(false);

  const fuelRateMap = { "PMG Petrol": "285.00", "HSD Diesel": "290.00", "HOBC Super": "310.00", LPG: "150.00", Kerosene: "200.00" };

  function handleFuelChange(v) {
    setForm(f => ({ ...f, fuelType: v, currentRate: fuelRateMap[v] || "" }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  const filteredHistory = historyFuelFilter === "All"
    ? rateHistory
    : rateHistory.filter(r => r.fuel === historyFuelFilter);

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-5">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <Tags className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Rate Management</h1>
            <p className="text-sm text-gray-500">Manage fuel selling rates and OMC announcements</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus size={16} /> New Rate Change
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white border border-gray-200 rounded-xl p-1 overflow-x-auto">
        {TABS.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-all ${
              activeTab === i
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── Tab 0: Current Rates ── */}
      {activeTab === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-800">Active Fuel Rates</h2>
            <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg">
              <Download size={14} /> Export
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {["Fuel Type", "Current Rate (₨/L)", "Previous Rate", "Effective Since", "Status", "Action"].map(h => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {currentRates.map((r, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-2.5 h-2.5 rounded-full ${
                          r.fuel.includes("PMG") ? "bg-green-500" :
                          r.fuel.includes("HSD") ? "bg-blue-500" : "bg-purple-500"
                        }`}></div>
                        <span className="font-medium text-gray-800">{r.fuel}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-bold text-gray-900 text-lg">₨ {r.rate}</td>
                    <td className="px-5 py-4 text-gray-500">₨ {r.previous}</td>
                    <td className="px-5 py-4 text-gray-600 text-sm">{r.since}</td>
                    <td className="px-5 py-4"><StatusBadge status={r.status} /></td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => setActiveTab(1)}
                        className="text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline"
                      >
                        Change Rate
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Tab 1: Change Rate ── */}
      {activeTab === 1 && (
        <div className="max-w-2xl space-y-4">
          {/* Warning Banner */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-800">
              <p className="font-semibold mb-1">⚠️ Important — Read Before Changing Rate</p>
              <p>A selling-rate change <strong>NEVER</strong> reprices existing sales, changes inventory cost, or affects customer receivables. Posted sales are permanent and immutable.</p>
            </div>
          </div>

          {submitted && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <p className="text-sm text-green-800 font-medium">Rate change submitted for approval successfully!</p>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-semibold text-gray-800 mb-5">Submit Rate Change</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Fuel Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Fuel Type <span className="text-red-500">*</span></label>
                <select
                  value={form.fuelType}
                  onChange={e => handleFuelChange(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  {["PMG Petrol", "HSD Diesel", "HOBC Super", "LPG", "Kerosene"].map(f => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Current Rate (read-only) */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Current Rate (₨/L)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">₨</span>
                    <input
                      type="text"
                      value={form.currentRate}
                      readOnly
                      className="w-full border border-gray-200 rounded-lg pl-7 pr-3 py-2.5 text-sm bg-gray-50 text-gray-500 cursor-not-allowed"
                    />
                  </div>
                </div>
                {/* New Rate */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">New Rate (₨/L) <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">₨</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={form.newRate}
                      onChange={e => setForm(f => ({ ...f, newRate: e.target.value }))}
                      placeholder="0.00"
                      required
                      className="w-full border border-gray-200 rounded-lg pl-7 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Effective From */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Effective From <span className="text-red-500">*</span></label>
                <input
                  type="datetime-local"
                  value={form.effectiveFrom}
                  onChange={e => setForm(f => ({ ...f, effectiveFrom: e.target.value }))}
                  required
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Rate Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Rate Type <span className="text-red-500">*</span></label>
                <div className="flex gap-4">
                  {[
                    { value: "purchase", label: "OMC Purchase Rate" },
                    { value: "retail", label: "Retail Selling Rate" },
                  ].map(opt => (
                    <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="rateType"
                        value={opt.value}
                        checked={form.rateType === opt.value}
                        onChange={e => setForm(f => ({ ...f, rateType: e.target.value }))}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-sm text-gray-700">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Reason */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Reason <span className="text-red-500">*</span></label>
                <textarea
                  value={form.reason}
                  onChange={e => setForm(f => ({ ...f, reason: e.target.value }))}
                  rows={3}
                  required
                  placeholder="e.g. OGRA circular notification for fortnightly revision..."
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              {/* OMC Ref */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">OMC Reference No <span className="text-gray-400 font-normal">(optional)</span></label>
                <input
                  type="text"
                  value={form.omcRef}
                  onChange={e => setForm(f => ({ ...f, omcRef: e.target.value }))}
                  placeholder="e.g. PSO-2026-1026"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Document Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Upload OMC Document <span className="text-gray-400 font-normal">(optional)</span></label>
                <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center hover:border-blue-400 transition-colors cursor-pointer">
                  <Upload className="w-5 h-5 text-gray-400 mx-auto mb-1.5" />
                  <p className="text-xs text-gray-500">Click to upload PDF or image</p>
                  <input type="file" accept=".pdf,.jpg,.png" className="hidden" />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg text-sm transition-colors"
                >
                  Submit for Approval
                </button>
                <button
                  type="button"
                  className="px-5 border border-gray-200 text-gray-600 font-medium py-2.5 rounded-lg text-sm hover:bg-gray-50 transition-colors"
                >
                  Schedule Rate Change
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Tab 2: Scheduled Rates ── */}
      {activeTab === 2 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">Upcoming & Pending Rate Changes</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {["Fuel Type", "New Rate", "Effective DateTime", "Status", "Authorized By", "Actions"].map(h => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {scheduled.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4 font-medium text-gray-800">{s.fuel}</td>
                    <td className="px-5 py-4 font-bold text-gray-900">₨ {s.newRate}</td>
                    <td className="px-5 py-4 text-gray-600 text-sm flex items-center gap-1.5">
                      <Clock size={14} className="text-gray-400" /> {s.effectiveAt}
                    </td>
                    <td className="px-5 py-4"><StatusBadge status={s.status} /></td>
                    <td className="px-5 py-4 text-gray-600">{s.authorizedBy}</td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 border border-gray-200 px-2.5 py-1 rounded-lg">
                          <Eye size={12} /> View
                        </button>
                        <button
                          onClick={() => setScheduled(prev => prev.filter(x => x.id !== s.id))}
                          className="flex items-center gap-1 text-xs text-red-600 hover:text-red-700 border border-red-100 px-2.5 py-1 rounded-lg"
                        >
                          <XCircle size={12} /> Cancel
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {scheduled.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-gray-400 text-sm">No scheduled rate changes</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Tab 3: Rate History ── */}
      {activeTab === 3 && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={historyFuelFilter}
                onChange={e => setHistoryFuelFilter(e.target.value)}
                className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {["All", "PMG Petrol", "HSD Diesel", "HOBC Super"].map(f => <option key={f}>{f}</option>)}
              </select>
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="date" className="pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">to</span>
              <input type="date" className="pl-7 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <button className="flex items-center gap-1.5 text-sm text-gray-500 border border-gray-200 px-3 py-2 rounded-lg hover:bg-gray-50">
              <Download size={14} /> Export
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {["Date", "Fuel Type", "Old Rate", "New Rate", "Δ Rate", "Changed By", "Approved By", "Reason"].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredHistory.map((r, i) => {
                    const delta = (parseFloat(r.new) - parseFloat(r.old)).toFixed(2);
                    return (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="px-4 py-3.5 text-sm text-gray-600 whitespace-nowrap">{r.date}</td>
                        <td className="px-4 py-3.5 font-medium text-gray-800">{r.fuel}</td>
                        <td className="px-4 py-3.5 text-gray-500">₨ {r.old}</td>
                        <td className="px-4 py-3.5 font-semibold text-gray-800">₨ {r.new}</td>
                        <td className="px-4 py-3.5">
                          <span className={`text-sm font-medium ${parseFloat(delta) >= 0 ? "text-green-600" : "text-red-600"}`}>
                            {parseFloat(delta) >= 0 ? "+" : ""}{delta}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-gray-600">{r.changedBy}</td>
                        <td className="px-4 py-3.5 text-gray-600">{r.approvedBy}</td>
                        <td className="px-4 py-3.5 text-sm text-gray-500 max-w-[200px] truncate">{r.reason}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── Tab 4: OMC Announcements ── */}
      {activeTab === 4 && (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-semibold mb-1">📋 OMC Announcements — Reference Only</p>
              <p>These announcements are <strong>REFERENCE ONLY</strong>. They do <strong>NOT</strong> update inventory cost, post any journal entry, or change selling rates automatically. Rate changes must be made separately in the "Change Rate" tab.</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-semibold text-gray-800">OMC Price Announcements</h2>
              <button className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors">
                <Plus size={14} /> Add Announcement
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {["Date", "OMC", "Fuel Type", "Announced Rate", "Reference No", "Document", "Entered By"].map(h => (
                      <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {omcAnnouncements.map((a, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-5 py-4 text-sm text-gray-600 whitespace-nowrap">{a.date}</td>
                      <td className="px-5 py-4">
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">{a.omc}</span>
                      </td>
                      <td className="px-5 py-4 font-medium text-gray-800">{a.fuel}</td>
                      <td className="px-5 py-4 font-bold text-gray-900">₨ {a.rate}</td>
                      <td className="px-5 py-4 text-sm text-gray-500 font-mono">{a.refNo}</td>
                      <td className="px-5 py-4">
                        {a.doc !== "—" ? (
                          <button className="text-blue-600 hover:underline text-sm flex items-center gap-1">
                            <Download size={12} /> {a.doc}
                          </button>
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-gray-600">{a.enteredBy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
