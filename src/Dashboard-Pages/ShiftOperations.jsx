import { useState } from "react";
import {
  Clock,
  User,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Plus,
  X,
  Eye,
  ChevronDown,
  Banknote,
  CreditCard,
  ArrowRightLeft,
  Building2,
  CalendarDays,
  Filter,
  Gauge,
  ClipboardList,
  History,
  Wallet,
} from "lucide-react";

const initialNozzles = [
  {
    id: 1,
    pump: "Pump-1/A",
    fuel: "PMG",
    attendant: "Ali",
    openElec: 45230.5,
    openMech: 45231.0,
    testing: 0,
  },
  {
    id: 2,
    pump: "Pump-1/B",
    fuel: "PMG",
    attendant: "Bilal",
    openElec: 38100.2,
    openMech: 38100.8,
    testing: 0,
  },
  {
    id: 3,
    pump: "Pump-2/A",
    fuel: "HSD",
    attendant: "Kamran",
    openElec: 62450.0,
    openMech: 62451.5,
    testing: 0,
  },
];

const shiftHistory = [
  {
    date: "25 Oct",
    shift: "SHIFT_A",
    cashier: "Ali Hassan",
    opening: 10000,
    closing: 51700,
    variance: 0,
    status: "LOCKED",
  },
  {
    date: "25 Oct",
    shift: "SHIFT_B",
    cashier: "Sara Malik",
    opening: 5000,
    closing: 38500,
    variance: -200,
    status: "LOCKED",
  },
  {
    date: "24 Oct",
    shift: "SHIFT_A",
    cashier: "Ali Hassan",
    opening: 10000,
    closing: 49200,
    variance: 0,
    status: "LOCKED",
  },
  {
    date: "24 Oct",
    shift: "SHIFT_B",
    cashier: "Sara Malik",
    opening: 5000,
    closing: 41000,
    variance: 500,
    status: "LOCKED",
  },
  {
    date: "Today",
    shift: "SHIFT_A",
    cashier: "Ali Hassan",
    opening: 10000,
    closing: null,
    variance: null,
    status: "OPEN",
  },
];

function fmtPKR(val) {
  if (val === null || val === undefined) return "—";
  return `₨ ${Number(val).toLocaleString("en-PK")}`;
}

function dispensed(close, open) {
  if (close === "" || close === undefined || close === null) return null;
  const c = parseFloat(close);
  const o = parseFloat(open);
  if (isNaN(c)) return null;
  return c < o ? 1000000 + c - o : c - o;
}

export default function ShiftOperations() {
  const [activeTab, setActiveTab] = useState("active");
  const [showModal, setShowModal] = useState(false);

  // Nozzle readings state
  const [nozzles, setNozzles] = useState(
    initialNozzles.map((n) => ({ ...n, closeElec: "", closeMech: "" }))
  );

  // Cash reconciliation state
  const [actualCash, setActualCash] = useState("");
  const [varianceReason, setVarianceReason] = useState("");
  const [shortageRecovery, setShortageRecovery] = useState("auto");

  // Open shift modal state
  const [newShift, setNewShift] = useState({
    date: "",
    shift: "SHIFT_A",
    cashier: "",
    supervisor: "",
    openingCash: "",
    confirmCash: "",
    notes: "",
  });

  // History filters
  const [histFilter, setHistFilter] = useState({
    from: "",
    to: "",
    shift: "",
    status: "",
  });

  // --- Computed values ---
  const openingCash = 10000;
  const cashSales = 45200;
  const otherReceipts = 0;
  const expensesPaid = 3500;
  const expectedCash = openingCash + cashSales + otherReceipts - expensesPaid; // 51700

  const actualCashNum = actualCash === "" ? null : parseFloat(actualCash);
  const cashVariance =
    actualCashNum !== null ? actualCashNum - expectedCash : null;

  const reconciliationComplete =
    actualCashNum !== null &&
    (cashVariance === 0 ||
      (cashVariance !== 0 && varianceReason.trim() !== "" && shortageRecovery));

  const handleNozzleChange = (id, field, value) => {
    setNozzles((prev) =>
      prev.map((n) => (n.id === id ? { ...n, [field]: value } : n))
    );
  };

  const tabs = [
    { id: "active", label: "Active Shift", icon: Clock },
    { id: "nozzle", label: "Nozzle Readings", icon: Gauge },
    { id: "cash", label: "Cash Reconciliation", icon: Wallet },
    { id: "history", label: "Shift History", icon: History },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* ── Page Header ── */}
      <div className="flex flex-col gap-4 mb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Shift Operations</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage daily shift openings, nozzle readings, and cash reconciliation
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Active shift badge */}
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-xs font-semibold whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            SHIFT A — Morning &nbsp;|&nbsp; Ali Hassan &nbsp;|&nbsp; 08:00 AM - 04:00 PM
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Open New Shift
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors">
              <XCircle className="w-4 h-4" />
              Close Shift
            </button>
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-1 border-b border-gray-200 mb-6 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ══════════════════════════════════════════════
          TAB: Active Shift
      ══════════════════════════════════════════════ */}
      {activeTab === "active" && (
        <div className="space-y-6">
          {/* Current Shift Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-gray-800 flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-blue-600" />
                Current Open Shift
              </h2>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                OPEN
              </span>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 text-sm">
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Shift ID</p>
                <p className="font-semibold text-gray-800">SH-2024-0142</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Date</p>
                <p className="font-semibold text-gray-800">26 Oct 2024</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Shift Name</p>
                <p className="font-semibold text-gray-800">SHIFT_A</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Start Time</p>
                <p className="font-semibold text-gray-800">08:00 AM</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Cashier</p>
                <p className="font-semibold text-gray-800 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-gray-400" />
                  Ali Hassan
                </p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Supervisor</p>
                <p className="font-semibold text-gray-800 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-gray-400" />
                  Ahmad Khan
                </p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Opening Cash</p>
                <p className="font-semibold text-gray-800">₨ 10,000</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Duration</p>
                <p className="font-semibold text-gray-800 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  3h 25min
                </p>
              </div>
            </div>
          </div>

          {/* Payment Summary Cards */}
          <div>
            <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3">
              Payment Summary
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {[
                {
                  label: "Cash Sales",
                  value: 45200,
                  icon: Banknote,
                  color: "text-green-600",
                  bg: "bg-green-50",
                },
                {
                  label: "Credit (Udhar)",
                  value: 12500,
                  icon: ClipboardList,
                  color: "text-amber-600",
                  bg: "bg-amber-50",
                },
                {
                  label: "Card / POS",
                  value: 8300,
                  icon: CreditCard,
                  color: "text-blue-600",
                  bg: "bg-blue-50",
                },
                {
                  label: "Bank Transfer",
                  value: 0,
                  icon: Building2,
                  color: "text-purple-600",
                  bg: "bg-purple-50",
                },
                {
                  label: "Total",
                  value: 66000,
                  icon: ArrowRightLeft,
                  color: "text-gray-700",
                  bg: "bg-gray-100",
                  bold: true,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`bg-white rounded-xl shadow-sm border border-gray-100 p-4 ${item.bold ? "lg:col-span-1" : ""}`}
                  >
                    <div className={`inline-flex p-2 rounded-lg ${item.bg} mb-3`}>
                      <Icon className={`w-4 h-4 ${item.color}`} />
                    </div>
                    <p className="text-xs text-gray-400 mb-1">{item.label}</p>
                    <p className={`text-lg font-bold ${item.color}`}>
                      {fmtPKR(item.value)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════
          TAB: Nozzle Readings
      ══════════════════════════════════════════════ */}
      {activeTab === "nozzle" && (
        <div className="space-y-4">
          {/* Warning banner */}
          <div className="flex items-start gap-3 px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-sm">
            <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-500" />
            <span>
              Enter <strong>BOTH</strong> electronic and mechanical readings.
              Variance &gt; ±0.5L will block shift closure.
            </span>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                  {[
                    "Nozzle",
                    "Fuel",
                    "Attendant",
                    "Open Elec",
                    "Close Elec",
                    "Open Mech",
                    "Close Mech",
                    "Testing (L)",
                    "Elec Dispensed",
                    "Mech Dispensed",
                    "Variance",
                    "Status",
                  ].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {nozzles.map((n) => {
                  const elecDisp = dispensed(n.closeElec, n.openElec);
                  const mechDisp = dispensed(n.closeMech, n.openMech);
                  const testing = parseFloat(n.testing) || 0;
                  const variance =
                    elecDisp !== null && mechDisp !== null
                      ? elecDisp - mechDisp - testing
                      : null;
                  const isAlert = variance !== null && Math.abs(variance) > 0.5;
                  return (
                    <tr key={n.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-800 whitespace-nowrap">
                        {n.pump}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            n.fuel === "PMG"
                              ? "bg-green-100 text-green-700"
                              : n.fuel === "HSD"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {n.fuel}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{n.attendant}</td>
                      <td className="px-4 py-3 text-gray-700 font-mono">{n.openElec.toFixed(2)}</td>
                      {/* Close Elec */}
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          step="0.01"
                          value={n.closeElec}
                          onChange={(e) =>
                            handleNozzleChange(n.id, "closeElec", e.target.value)
                          }
                          placeholder="0.00"
                          className="w-28 px-2 py-1 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </td>
                      <td className="px-4 py-3 text-gray-700 font-mono">{n.openMech.toFixed(2)}</td>
                      {/* Close Mech */}
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          step="0.01"
                          value={n.closeMech}
                          onChange={(e) =>
                            handleNozzleChange(n.id, "closeMech", e.target.value)
                          }
                          placeholder="0.00"
                          className="w-28 px-2 py-1 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </td>
                      {/* Testing */}
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          max="10"
                          value={n.testing}
                          onChange={(e) =>
                            handleNozzleChange(n.id, "testing", e.target.value)
                          }
                          className="w-20 px-2 py-1 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </td>
                      <td className="px-4 py-3 font-mono text-gray-700">
                        {elecDisp !== null ? elecDisp.toFixed(2) : "—"}
                      </td>
                      <td className="px-4 py-3 font-mono text-gray-700">
                        {mechDisp !== null ? mechDisp.toFixed(2) : "—"}
                      </td>
                      <td className={`px-4 py-3 font-mono font-semibold ${
                        variance === null
                          ? "text-gray-400"
                          : isAlert
                          ? "text-red-600"
                          : "text-green-600"
                      }`}>
                        {variance !== null ? variance.toFixed(2) : "—"}
                      </td>
                      <td className="px-4 py-3">
                        {variance === null ? (
                          <span className="text-gray-400 text-xs">Pending</span>
                        ) : isAlert ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-xs font-bold">
                            <XCircle className="w-3 h-3" /> ALERT
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                            <CheckCircle className="w-3 h-3" /> OK
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Notes */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-2 px-4 py-3 bg-blue-50 border border-blue-100 rounded-xl text-blue-800 text-xs">
              <ArrowRightLeft className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-500" />
              <span>
                <strong>Counter Rollover:</strong> If closing &lt; opening, system applies rollover:{" "}
                <code className="bg-blue-100 px-1 rounded">(1,000,000 + closing) − opening</code>
              </span>
            </div>
            <div className="flex items-start gap-2 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 text-xs">
              <Gauge className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" />
              <span>
                <strong>Testing Liters:</strong> Max 10L/day. Credited back to tank stock.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════
          TAB: Cash Reconciliation
      ══════════════════════════════════════════════ */}
      {activeTab === "cash" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Formula card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-blue-600" />
              Reconciliation Formula
            </h2>
            <div className="space-y-1 mb-4 text-sm bg-gray-50 rounded-lg p-4 font-mono text-gray-600">
              <p>Expected Cash = Opening Cash + Cash Receipts − Cash Payments</p>
              <p>Cash Variance = Actual Cash Counted − Expected Cash</p>
            </div>

            {/* Breakdown */}
            <div className="space-y-2 text-sm">
              {[
                { label: "Opening Cash", value: 10000, prefix: "" },
                { label: "+ Cash Sales", value: 45200, prefix: "+" },
                { label: "+ Other Receipts", value: 0, prefix: "+" },
                { label: "− Expenses Paid", value: 3500, prefix: "−", negative: true },
              ].map((row) => (
                <div key={row.label} className="flex justify-between items-center py-1.5 border-b border-gray-100">
                  <span className="text-gray-600">{row.label}</span>
                  <span className={`font-medium ${row.negative ? "text-red-600" : "text-gray-800"}`}>
                    {row.negative ? `− ₨ ${row.value.toLocaleString()}` : fmtPKR(row.value)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between items-center py-2 bg-blue-50 rounded-lg px-3 mt-2">
                <span className="font-semibold text-blue-800">= Expected Cash</span>
                <span className="font-bold text-blue-800">{fmtPKR(expectedCash)}</span>
              </div>
            </div>
          </div>

          {/* Input & variance card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-5">
            <h2 className="text-base font-semibold text-gray-800 flex items-center gap-2">
              <Wallet className="w-5 h-5 text-blue-600" />
              Cash Count Entry
            </h2>

            {/* Actual Cash Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Actual Cash Counted (₨)
              </label>
              <input
                type="number"
                value={actualCash}
                onChange={(e) => setActualCash(e.target.value)}
                placeholder="Enter counted amount..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Live variance */}
            {cashVariance !== null && (
              <div
                className={`flex items-center justify-between px-4 py-3 rounded-lg border ${
                  cashVariance === 0
                    ? "bg-green-50 border-green-200"
                    : cashVariance < 0
                    ? "bg-red-50 border-red-200"
                    : "bg-amber-50 border-amber-200"
                }`}
              >
                <span
                  className={`text-sm font-semibold ${
                    cashVariance === 0
                      ? "text-green-700"
                      : cashVariance < 0
                      ? "text-red-700"
                      : "text-amber-700"
                  }`}
                >
                  {cashVariance === 0
                    ? "✓ No Variance"
                    : cashVariance < 0
                    ? `⚠ Shortage`
                    : `⚠ Surplus`}
                </span>
                <span
                  className={`text-lg font-bold ${
                    cashVariance === 0
                      ? "text-green-700"
                      : cashVariance < 0
                      ? "text-red-700"
                      : "text-amber-700"
                  }`}
                >
                  {cashVariance >= 0 ? "+" : ""}
                  {fmtPKR(cashVariance)}
                </span>
              </div>
            )}

            {/* Variance reason */}
            {cashVariance !== null && cashVariance !== 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Variance Reason <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={varianceReason}
                  onChange={(e) => setVarianceReason(e.target.value)}
                  rows={3}
                  placeholder="Explain the reason for cash variance..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>
            )}

            {/* Shortage recovery options */}
            {cashVariance !== null && cashVariance < 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Shortage Recovery
                </p>
                <div className="space-y-2">
                  {[
                    { value: "auto", label: "Auto-debit from salary" },
                    { value: "writeoff", label: "Written Off" },
                    { value: "pending", label: "Pending" },
                  ].map((opt) => (
                    <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="shortageRecovery"
                        value={opt.value}
                        checked={shortageRecovery === opt.value}
                        onChange={() => setShortageRecovery(opt.value)}
                        className="text-blue-600"
                      />
                      <span className="text-sm text-gray-700">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Warning */}
            <div className="flex items-start gap-2 px-3 py-2.5 bg-red-50 border border-red-100 rounded-lg text-red-700 text-xs">
              <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-500" />
              <span>
                Cash shortages are automatically debited from the responsible
                attendant's salary ledger.
              </span>
            </div>

            {/* Close Shift button */}
            <button
              disabled={!reconciliationComplete}
              className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                reconciliationComplete
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              Close Shift
            </button>
            {!reconciliationComplete && (
              <p className="text-xs text-gray-400 text-center -mt-2">
                Enter actual cash counted and fill all required fields to close shift.
              </p>
            )}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════
          TAB: Shift History
      ══════════════════════════════════════════════ */}
      {activeTab === "history" && (
        <div className="space-y-4">
          {/* Filter row */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <label className="block text-xs text-gray-500 mb-1">From Date</label>
                <input
                  type="date"
                  value={histFilter.from}
                  onChange={(e) =>
                    setHistFilter((f) => ({ ...f, from: e.target.value }))
                  }
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">To Date</label>
                <input
                  type="date"
                  value={histFilter.to}
                  onChange={(e) =>
                    setHistFilter((f) => ({ ...f, to: e.target.value }))
                  }
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Shift</label>
                <select
                  value={histFilter.shift}
                  onChange={(e) =>
                    setHistFilter((f) => ({ ...f, shift: e.target.value }))
                  }
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Shifts</option>
                  <option value="SHIFT_A">SHIFT_A</option>
                  <option value="SHIFT_B">SHIFT_B</option>
                  <option value="SHIFT_C">SHIFT_C</option>
                  <option value="NIGHT">NIGHT</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Status</label>
                <select
                  value={histFilter.status}
                  onChange={(e) =>
                    setHistFilter((f) => ({ ...f, status: e.target.value }))
                  }
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Statuses</option>
                  <option value="OPEN">OPEN</option>
                  <option value="LOCKED">LOCKED</option>
                </select>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                <Filter className="w-4 h-4" />
                Apply
              </button>
            </div>
          </div>

          {/* History Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                  {["Date", "Shift", "Cashier", "Opening ₨", "Closing ₨", "Variance", "Status", "Actions"].map(
                    (h) => (
                      <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {shiftHistory.map((row, i) => {
                  const isOpen = row.status === "OPEN";
                  return (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-gray-700 font-medium">{row.date}</td>
                      <td className="px-4 py-3 text-gray-600">{row.shift}</td>
                      <td className="px-4 py-3 text-gray-600">{row.cashier}</td>
                      <td className="px-4 py-3 text-gray-700">{fmtPKR(row.opening)}</td>
                      <td className="px-4 py-3 text-gray-700">
                        {row.closing !== null ? fmtPKR(row.closing) : "—"}
                      </td>
                      <td className={`px-4 py-3 font-medium ${
                        row.variance === null
                          ? "text-gray-400"
                          : row.variance === 0
                          ? "text-green-600"
                          : row.variance < 0
                          ? "text-red-600"
                          : "text-amber-600"
                      }`}>
                        {row.variance !== null
                          ? (row.variance >= 0 ? "" : "") + fmtPKR(row.variance)
                          : "—"}
                      </td>
                      <td className="px-4 py-3">
                        {isOpen ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            OPEN
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                            LOCKED
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <button className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors">
                          <Eye className="w-3.5 h-3.5" />
                          View
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════
          MODAL: Open New Shift
      ══════════════════════════════════════════════ */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900 flex items-center gap-2">
                <Plus className="w-5 h-5 text-blue-600" />
                Open New Shift
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal body */}
            <div className="px-6 py-5 space-y-4">
              {/* Business Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Business Date
                </label>
                <input
                  type="date"
                  value={newShift.date}
                  onChange={(e) =>
                    setNewShift((s) => ({ ...s, date: e.target.value }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Shift */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Shift
                </label>
                <div className="relative">
                  <select
                    value={newShift.shift}
                    onChange={(e) =>
                      setNewShift((s) => ({ ...s, shift: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="SHIFT_A">SHIFT_A — Morning</option>
                    <option value="SHIFT_B">SHIFT_B — Afternoon</option>
                    <option value="SHIFT_C">SHIFT_C — Evening</option>
                    <option value="NIGHT">NIGHT — Night</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Cashier */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Cashier
                </label>
                <div className="relative">
                  <select
                    value={newShift.cashier}
                    onChange={(e) =>
                      setNewShift((s) => ({ ...s, cashier: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Cashier...</option>
                    <option value="ali">Ali Hassan</option>
                    <option value="sara">Sara Malik</option>
                    <option value="kamran">Kamran Ahmed</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Supervisor */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Supervisor
                </label>
                <div className="relative">
                  <select
                    value={newShift.supervisor}
                    onChange={(e) =>
                      setNewShift((s) => ({ ...s, supervisor: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Supervisor...</option>
                    <option value="ahmad">Ahmad Khan</option>
                    <option value="usman">Usman Raza</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Opening Cash */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Opening Cash (₨)
                </label>
                <input
                  type="number"
                  value={newShift.openingCash}
                  onChange={(e) =>
                    setNewShift((s) => ({ ...s, openingCash: e.target.value }))
                  }
                  placeholder="Enter opening cash amount..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Confirm Opening Cash */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Confirm Opening Cash (₨)
                </label>
                <input
                  type="number"
                  value={newShift.confirmCash}
                  onChange={(e) =>
                    setNewShift((s) => ({ ...s, confirmCash: e.target.value }))
                  }
                  placeholder="Re-enter opening cash amount..."
                  className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    newShift.confirmCash &&
                    newShift.confirmCash !== newShift.openingCash
                      ? "border-red-400 bg-red-50"
                      : "border-gray-300"
                  }`}
                />
                {newShift.confirmCash &&
                  newShift.confirmCash !== newShift.openingCash && (
                    <p className="text-xs text-red-500 mt-1">
                      Cash amounts do not match.
                    </p>
                  )}
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Notes (optional)
                </label>
                <textarea
                  value={newShift.notes}
                  onChange={(e) =>
                    setNewShift((s) => ({ ...s, notes: e.target.value }))
                  }
                  rows={3}
                  placeholder="Any additional notes..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>
            </div>

            {/* Modal footer */}
            <div className="flex gap-3 px-6 pb-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                disabled={
                  !newShift.date ||
                  !newShift.cashier ||
                  !newShift.supervisor ||
                  !newShift.openingCash ||
                  newShift.openingCash !== newShift.confirmCash
                }
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
                  newShift.date &&
                  newShift.cashier &&
                  newShift.supervisor &&
                  newShift.openingCash &&
                  newShift.openingCash === newShift.confirmCash
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
                onClick={() => {
                  // Open shift logic would go here
                  setShowModal(false);
                }}
              >
                Open Shift
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
