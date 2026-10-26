import { useState } from "react";
import {
  TrendingUp,
  Droplets,
  Wallet,
  BarChart2,
  Search,
  Filter,
  Plus,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Upload,
  ChevronDown,
  CreditCard,
  Banknote,
  Building2,
  User,
} from "lucide-react";

const TABS = ["Sales Ledger", "New Cash Sale", "Credit Sale (Udhar)", "Sale Reversal"];

const NOZZLE_CONFIG = {
  "Pump-1/A": { fuel: "PMG Petrol", rate: 285 },
  "Pump-1/B": { fuel: "PMG Petrol", rate: 285 },
  "Pump-2/A": { fuel: "HSD Diesel", rate: 290 },
  "Pump-2/B": { fuel: "HOBC Super", rate: 310 },
};

const AVCO = { "PMG Petrol": 265, "HSD Diesel": 272, "HOBC Super": 290 };

const SAMPLE_TRANSACTIONS = [
  {
    ref: "TXN-001",
    time: "08:15",
    nozzle: "Pump-1/A",
    fuel: "PMG",
    liters: 50,
    rate: 285,
    gross: 14250,
    discount: 0,
    net: 14250,
    payment: "CASH",
    customer: "—",
    avco: 265,
    cogs: 13250,
    profit: 1000,
    status: "POSTED",
  },
  {
    ref: "TXN-002",
    time: "08:22",
    nozzle: "Pump-2/A",
    fuel: "HSD",
    liters: 100,
    rate: 290,
    gross: 29000,
    discount: 0,
    net: 29000,
    payment: "CREDIT",
    customer: "Al-Noor Transport",
    avco: 272,
    cogs: 27200,
    profit: 1800,
    status: "POSTED",
  },
  {
    ref: "TXN-003",
    time: "09:05",
    nozzle: "Pump-1/B",
    fuel: "PMG",
    liters: 30,
    rate: 285,
    gross: 8550,
    discount: 0,
    net: 8550,
    payment: "CARD",
    customer: "—",
    avco: 265,
    cogs: 7950,
    profit: 600,
    status: "POSTED",
  },
  {
    ref: "TXN-004",
    time: "09:30",
    nozzle: "Pump-2/A",
    fuel: "HSD",
    liters: 80,
    rate: 290,
    gross: 23200,
    discount: 0,
    net: 23200,
    payment: "CREDIT",
    customer: "Govt Hospital",
    avco: 272,
    cogs: 21760,
    profit: 1440,
    status: "REVERSED",
  },
];

function fmt(n) {
  return n.toLocaleString("en-PK");
}

// ─── Stat Card ───────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, sub, iconBg, iconColor }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className={`${iconBg} p-2.5 rounded-lg`}>
          <Icon size={20} className={iconColor} />
        </div>
        <span className="text-sm font-medium text-gray-500">{label}</span>
      </div>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
      {sub && <div className="flex flex-wrap gap-3">{sub}</div>}
    </div>
  );
}

// ─── Sales Ledger Tab ─────────────────────────────────────────────────────────
function SalesLedger() {
  const [filters, setFilters] = useState({
    date: "",
    shift: "",
    fuel: "",
    payment: "",
    nozzle: "",
  });

  const handleFilter = (key, val) => setFilters((p) => ({ ...p, [key]: val }));

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Filter size={16} className="text-blue-600" />
          <span className="text-sm font-semibold text-gray-700">Filters</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <input
            type="date"
            value={filters.date}
            onChange={(e) => handleFilter("date", e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={filters.shift}
            onChange={(e) => handleFilter("shift", e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Shifts</option>
            <option>SHIFT_A</option>
            <option>SHIFT_B</option>
            <option>SHIFT_C</option>
          </select>
          <select
            value={filters.fuel}
            onChange={(e) => handleFilter("fuel", e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Fuels</option>
            <option>PMG Petrol</option>
            <option>HSD Diesel</option>
            <option>HOBC Super</option>
          </select>
          <select
            value={filters.payment}
            onChange={(e) => handleFilter("payment", e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Payments</option>
            <option>CASH</option>
            <option>CREDIT</option>
            <option>CARD</option>
            <option>BANK TRANSFER</option>
          </select>
          <select
            value={filters.nozzle}
            onChange={(e) => handleFilter("nozzle", e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Nozzles</option>
            <option>Pump-1/A</option>
            <option>Pump-1/B</option>
            <option>Pump-2/A</option>
            <option>Pump-2/B</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {[
                  "Ref#","Time","Nozzle","Fuel","Liters","Rate","Gross","Discount",
                  "Net","Payment","Customer","AVCO","COGS","Profit","Status",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-3 py-3 text-left font-semibold text-gray-600 whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SAMPLE_TRANSACTIONS.map((tx) => {
                const isReversed = tx.status === "REVERSED";
                const rowCls = isReversed ? "line-through text-gray-400" : "text-gray-700";
                return (
                  <tr
                    key={tx.ref}
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className={`px-3 py-2.5 font-mono font-semibold ${rowCls}`}>{tx.ref}</td>
                    <td className={`px-3 py-2.5 ${rowCls}`}>{tx.time}</td>
                    <td className={`px-3 py-2.5 ${rowCls}`}>{tx.nozzle}</td>
                    <td className={`px-3 py-2.5 ${rowCls}`}>
                      <span
                        className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                          tx.fuel === "PMG"
                            ? "bg-blue-50 text-blue-700"
                            : tx.fuel === "HSD"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-purple-50 text-purple-700"
                        }`}
                      >
                        {tx.fuel}
                      </span>
                    </td>
                    <td className={`px-3 py-2.5 ${rowCls}`}>{tx.liters}L</td>
                    <td className={`px-3 py-2.5 ${rowCls}`}>₨{tx.rate}</td>
                    <td className={`px-3 py-2.5 ${rowCls}`}>₨{fmt(tx.gross)}</td>
                    <td className={`px-3 py-2.5 ${rowCls}`}>₨{tx.discount}</td>
                    <td className={`px-3 py-2.5 font-semibold ${rowCls}`}>₨{fmt(tx.net)}</td>
                    <td className={`px-3 py-2.5 ${rowCls}`}>
                      <span
                        className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                          tx.payment === "CASH"
                            ? "bg-green-50 text-green-700"
                            : tx.payment === "CREDIT"
                            ? "bg-orange-50 text-orange-700"
                            : "bg-indigo-50 text-indigo-700"
                        }`}
                      >
                        {tx.payment}
                      </span>
                    </td>
                    <td className={`px-3 py-2.5 ${rowCls}`}>{tx.customer}</td>
                    <td className={`px-3 py-2.5 ${rowCls}`}>₨{tx.avco}</td>
                    <td className={`px-3 py-2.5 ${rowCls}`}>₨{fmt(tx.cogs)}</td>
                    <td className={`px-3 py-2.5 text-green-600 font-semibold ${isReversed ? "line-through" : ""}`}>
                      ₨{fmt(tx.profit)}
                    </td>
                    <td className="px-3 py-2.5">
                      {isReversed ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-50 text-red-600 rounded-full text-xs font-semibold">
                          <XCircle size={11} /> REVERSED
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-50 text-green-600 rounded-full text-xs font-semibold">
                          <CheckCircle size={11} /> POSTED
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs text-gray-500">Showing 4 of 4 transactions</span>
          <span className="text-xs text-gray-400">Today · All Shifts</span>
        </div>
      </div>
    </div>
  );
}

// ─── Sale Form (shared between Cash & Credit) ─────────────────────────────────
function SaleForm({ isCredit = false }) {
  const [nozzle, setNozzle] = useState("Pump-1/A");
  const [liters, setLiters] = useState("");
  const [discount, setDiscount] = useState(0);
  const [payMethod, setPayMethod] = useState("Cash");
  const [attendant, setAttendant] = useState("Ali Hassan");
  // Credit-only fields
  const [customer, setCustomer] = useState("Al-Noor Transport");
  const [vehicleReg, setVehicleReg] = useState("");
  const [indentNo, setIndentNo] = useState("");
  const [odometer, setOdometer] = useState("");
  const [dueDate, setDueDate] = useState("");

  const config = NOZZLE_CONFIG[nozzle];
  const fuel = config.fuel;
  const rate = config.rate;
  const avco = AVCO[fuel];
  const grossAmt = liters ? parseFloat(liters) * rate : 0;
  const discountAmt = parseFloat(discount) || 0;
  const netAmt = grossAmt - discountAmt;
  const cogs = liters ? parseFloat(liters) * avco : 0;
  const profit = netAmt - cogs;

  // Credit utilization
  const creditBalance = 45000;
  const creditLimit = 100000;
  const creditAvailable = creditLimit - creditBalance;
  const utilization = Math.round((creditBalance / creditLimit) * 100);
  const wouldExceed = isCredit && netAmt > 0 && netAmt > creditAvailable;

  const inputCls =
    "border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full";
  const readOnlyCls =
    "border border-gray-100 rounded-lg px-3 py-2 text-sm text-gray-600 bg-gray-50 w-full cursor-not-allowed";
  const labelCls = "block text-xs font-semibold text-gray-600 mb-1";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Form */}
      <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
        <h3 className="text-sm font-bold text-gray-700 pb-2 border-b border-gray-100">
          {isCredit ? "Credit Sale (Udhar) Details" : "New Cash Sale Details"}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Shift */}
          <div>
            <label className={labelCls}>Shift</label>
            <input readOnly value="SHIFT_A" className={readOnlyCls} />
          </div>

          {/* Nozzle */}
          <div>
            <label className={labelCls}>Nozzle</label>
            <select
              value={nozzle}
              onChange={(e) => setNozzle(e.target.value)}
              className={inputCls}
            >
              {Object.keys(NOZZLE_CONFIG).map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </div>

          {/* Fuel Type */}
          <div>
            <label className={labelCls}>Fuel Type</label>
            <input readOnly value={fuel} className={readOnlyCls} />
          </div>

          {/* Liters */}
          <div>
            <label className={labelCls}>Liters Sold</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={liters}
              onChange={(e) => setLiters(e.target.value)}
              placeholder="Enter liters"
              className={inputCls}
            />
          </div>

          {/* Rate */}
          <div>
            <label className={labelCls}>Current Rate</label>
            <input readOnly value={`₨ ${rate.toFixed(2)}/L`} className={readOnlyCls} />
          </div>

          {/* Gross Amount */}
          <div>
            <label className={labelCls}>Gross Amount</label>
            <input
              readOnly
              value={grossAmt > 0 ? `₨ ${fmt(grossAmt)}` : "₨ 0.00"}
              className={readOnlyCls}
            />
          </div>

          {/* Discount */}
          <div>
            <label className={labelCls}>
              Discount (₨){" "}
              <span className="text-amber-500 font-normal">(Requires supervisor approval)</span>
            </label>
            <input
              type="number"
              min="0"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              className={inputCls}
            />
          </div>

          {/* Net Amount */}
          <div>
            <label className={labelCls}>Net Amount</label>
            <input
              readOnly
              value={netAmt > 0 ? `₨ ${fmt(netAmt)}` : "₨ 0.00"}
              className={`${readOnlyCls} font-bold text-blue-700`}
            />
          </div>

          {/* Payment Method (Cash Sale only) */}
          {!isCredit && (
            <div className="sm:col-span-2">
              <label className={labelCls}>Payment Method</label>
              <div className="flex gap-3">
                {["Cash", "Card", "Bank Transfer"].map((pm) => (
                  <label
                    key={pm}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border cursor-pointer text-sm transition-colors ${
                      payMethod === pm
                        ? "border-blue-600 bg-blue-50 text-blue-700 font-semibold"
                        : "border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payMethod"
                      value={pm}
                      checked={payMethod === pm}
                      onChange={() => setPayMethod(pm)}
                      className="accent-blue-600"
                    />
                    {pm === "Cash" && <Banknote size={14} />}
                    {pm === "Card" && <CreditCard size={14} />}
                    {pm === "Bank Transfer" && <Building2 size={14} />}
                    {pm}
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Attendant */}
          <div className={isCredit ? "" : "sm:col-span-2"}>
            <label className={labelCls}>Attendant / Operator</label>
            <select
              value={attendant}
              onChange={(e) => setAttendant(e.target.value)}
              className={inputCls}
            >
              <option>Ali Hassan</option>
              <option>Bilal Ahmed</option>
              <option>Kamran Malik</option>
            </select>
          </div>
        </div>

        {/* ── Credit-only fields ── */}
        {isCredit && (
          <>
            <div className="border-t border-gray-100 pt-4">
              <h4 className="text-xs font-bold text-gray-600 mb-3 uppercase tracking-wide">
                Credit / Udhar Details
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Customer */}
                <div>
                  <label className={labelCls}>Customer</label>
                  <div className="flex gap-2">
                    <select
                      value={customer}
                      onChange={(e) => setCustomer(e.target.value)}
                      className={inputCls}
                    >
                      <option>Al-Noor Transport</option>
                      <option>Govt Hospital</option>
                      <option>Hamid Khan</option>
                    </select>
                    <button className="flex items-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap">
                      <Plus size={13} /> Quick Add
                    </button>
                  </div>
                </div>

                {/* Vehicle Reg */}
                <div>
                  <label className={labelCls}>Vehicle Registration No.</label>
                  <input
                    type="text"
                    value={vehicleReg}
                    onChange={(e) => setVehicleReg(e.target.value)}
                    placeholder="e.g. ABC-1234"
                    className={inputCls}
                  />
                </div>

                {/* Paper Indent No */}
                <div>
                  <label className={labelCls}>
                    Paper Indent Number{" "}
                    <span className="text-red-500">(required, unique)</span>
                  </label>
                  <input
                    type="text"
                    value={indentNo}
                    onChange={(e) => setIndentNo(e.target.value)}
                    placeholder="e.g. IND-2024-001"
                    className={inputCls}
                    required
                  />
                </div>

                {/* Odometer */}
                <div>
                  <label className={labelCls}>Odometer Reading (km)</label>
                  <input
                    type="number"
                    min="0"
                    value={odometer}
                    onChange={(e) => setOdometer(e.target.value)}
                    placeholder="e.g. 54200"
                    className={inputCls}
                  />
                </div>

                {/* Due Date */}
                <div>
                  <label className={labelCls}>Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className={inputCls}
                  />
                </div>

                {/* Payment Method (credit) */}
                <div>
                  <label className={labelCls}>Payment Method</label>
                  <select
                    value={payMethod}
                    onChange={(e) => setPayMethod(e.target.value)}
                    className={inputCls}
                  >
                    <option>Cash</option>
                    <option>Card</option>
                    <option>Bank Transfer</option>
                  </select>
                </div>

                {/* Chit Photo */}
                <div className="sm:col-span-2">
                  <label className={labelCls}>Chit Photo Upload</label>
                  <label className="flex items-center gap-3 border border-dashed border-gray-300 rounded-lg px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors">
                    <Upload size={16} className="text-gray-400" />
                    <span className="text-sm text-gray-500">Click to upload chit photo (JPG / PNG / PDF)</span>
                    <input type="file" accept="image/*,.pdf" className="hidden" />
                  </label>
                </div>
              </div>
            </div>

            {/* Credit Limit Check */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 mb-1">
                <User size={15} className="text-blue-600" />
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wide">
                  Credit Limit Check — {customer}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { label: "Balance", value: `₨ ${fmt(creditBalance)}`, cls: "text-orange-600" },
                  { label: "Limit", value: `₨ ${fmt(creditLimit)}`, cls: "text-gray-700" },
                  { label: "Available", value: `₨ ${fmt(creditAvailable)}`, cls: "text-green-600" },
                ].map(({ label, value, cls }) => (
                  <div key={label} className="bg-white rounded-lg p-2.5 border border-blue-100">
                    <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                    <p className={`text-sm font-bold ${cls}`}>{value}</p>
                  </div>
                ))}
              </div>
              {/* Progress bar */}
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Credit Utilization</span>
                  <span>{utilization}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      utilization >= 80 ? "bg-red-500" : utilization >= 60 ? "bg-amber-500" : "bg-green-500"
                    }`}
                    style={{ width: `${utilization}%` }}
                  />
                </div>
              </div>
              {wouldExceed && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg p-3">
                  <AlertTriangle size={14} className="text-red-600 mt-0.5 shrink-0" />
                  <p className="text-xs text-red-700 font-medium">
                    This sale of ₨ {fmt(Math.round(netAmt))} exceeds the available credit limit of ₨{" "}
                    {fmt(creditAvailable)}. Supervisor approval required.
                  </p>
                </div>
              )}
            </div>
          </>
        )}

        {/* Post Button */}
        <div className="pt-2">
          <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm transition-colors shadow-sm">
            Post Sale
          </button>
          <p className="text-xs text-amber-600 flex items-center gap-1.5 mt-2">
            <AlertTriangle size={12} />
            Rate and AVCO will be locked permanently at time of posting.
          </p>
        </div>
      </div>

      {/* Live Sale Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 h-fit sticky top-4">
        <h3 className="text-sm font-bold text-gray-700 mb-4 pb-2 border-b border-gray-100">
          Sale Summary
        </h3>
        <div className="space-y-2.5">
          {[
            { label: "Nozzle", value: nozzle },
            { label: "Fuel", value: fuel },
            { label: "Liters", value: liters ? `${liters} L` : "—" },
            { label: "Rate", value: `₨ ${rate.toFixed(2)}` },
            { label: "Gross", value: grossAmt > 0 ? `₨ ${fmt(grossAmt)}` : "₨ 0.00" },
            { label: "Discount", value: `₨ ${fmt(discountAmt)}`, warn: discountAmt > 0 },
            {
              label: "Net",
              value: netAmt > 0 ? `₨ ${fmt(netAmt)}` : "₨ 0.00",
              highlight: true,
            },
            { label: "AVCO Cost", value: `₨ ${avco.toFixed(2)}` },
            { label: "COGS", value: cogs > 0 ? `₨ ${fmt(Math.round(cogs))}` : "₨ 0.00" },
            {
              label: "Gross Profit",
              value: profit > 0 ? `₨ ${fmt(Math.round(profit))}` : "₨ 0.00",
              profit: true,
            },
          ].map(({ label, value, highlight, warn, profit: isProfit }) => (
            <div
              key={label}
              className={`flex justify-between items-center py-1.5 ${
                highlight ? "border-t border-b border-blue-100 my-1" : "border-b border-gray-50"
              }`}
            >
              <span className="text-xs text-gray-500">{label}</span>
              <span
                className={`text-xs font-semibold ${
                  highlight
                    ? "text-blue-700 text-sm"
                    : isProfit
                    ? "text-green-600"
                    : warn
                    ? "text-amber-600"
                    : "text-gray-700"
                }`}
              >
                {value}
              </span>
            </div>
          ))}
        </div>
        {isCredit && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-xs text-gray-500">Customer</p>
            <p className="text-sm font-semibold text-gray-700 mt-0.5">{customer}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Sale Reversal Tab ────────────────────────────────────────────────────────
function SaleReversal() {
  const [refSearch, setRefSearch] = useState("TXN-001");
  const [dateSearch, setDateSearch] = useState("");
  const [reason, setReason] = useState("");
  const [found, setFound] = useState(SAMPLE_TRANSACTIONS[0]);

  const handleSearch = () => {
    const tx = SAMPLE_TRANSACTIONS.find(
      (t) => t.ref.toLowerCase() === refSearch.toLowerCase()
    );
    setFound(tx || null);
  };

  return (
    <div className="space-y-5 max-w-3xl">
      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h3 className="text-sm font-bold text-gray-700 mb-4 pb-2 border-b border-gray-100">
          Find Transaction to Reverse
        </h3>
        <div className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[160px]">
            <label className="block text-xs font-semibold text-gray-600 mb-1">Reference #</label>
            <input
              type="text"
              value={refSearch}
              onChange={(e) => setRefSearch(e.target.value)}
              placeholder="e.g. TXN-001"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            />
          </div>
          <div className="flex-1 min-w-[160px]">
            <label className="block text-xs font-semibold text-gray-600 mb-1">Date</label>
            <input
              type="date"
              value={dateSearch}
              onChange={(e) => setDateSearch(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            />
          </div>
          <button
            onClick={handleSearch}
            className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors"
          >
            <Search size={15} /> Search
          </button>
        </div>
      </div>

      {/* Found Sale */}
      {found ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-700">Transaction Found</h3>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                found.status === "REVERSED"
                  ? "bg-red-50 text-red-600"
                  : "bg-green-50 text-green-600"
              }`}
            >
              {found.status === "REVERSED" ? <XCircle size={12} /> : <CheckCircle size={12} />}
              {found.status}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Ref #", value: found.ref },
              { label: "Time", value: found.time },
              { label: "Nozzle", value: found.nozzle },
              { label: "Fuel", value: found.fuel },
              { label: "Liters", value: `${found.liters} L` },
              { label: "Amount", value: `₨ ${fmt(found.net)}` },
              { label: "Payment", value: found.payment },
              { label: "Customer", value: found.customer },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                <p className="text-sm font-semibold text-gray-700">{value}</p>
              </div>
            ))}
          </div>

          {found.status === "REVERSED" && (
            <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg p-3">
              <AlertTriangle size={14} className="text-red-600 mt-0.5 shrink-0" />
              <p className="text-xs text-red-700 font-medium">
                This transaction has already been reversed and cannot be reversed again.
              </p>
            </div>
          )}

          {found.status !== "REVERSED" && (
            <>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Reason for Reversal <span className="text-red-500">(required)</span>
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={3}
                  placeholder="Describe the reason for this reversal..."
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full resize-none"
                />
              </div>

              <div className="space-y-3">
                <button
                  disabled={!reason.trim()}
                  className="w-full py-3 bg-red-600 hover:bg-red-700 disabled:bg-red-300 disabled:cursor-not-allowed text-white rounded-xl font-bold text-sm transition-colors shadow-sm"
                >
                  Create Reversal
                </button>
                <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg p-3">
                  <AlertTriangle size={14} className="text-amber-600 mt-0.5 shrink-0" />
                  <p className="text-xs text-amber-700">
                    A formal reversal entry will be created. The original sale is preserved in the
                    audit trail.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-10 flex flex-col items-center gap-3 text-gray-400">
          <Search size={32} strokeWidth={1.5} />
          <p className="text-sm">No transaction found. Try a different Ref# or date.</p>
        </div>
      )}
    </div>
  );
}

// ─── Main Sales Component ─────────────────────────────────────────────────────
export default function Sales() {
  const [activeTab, setActiveTab] = useState("Sales Ledger");

  const stats = [
    {
      icon: TrendingUp,
      label: "Total Sales Today",
      value: "₨ 4,22,050",
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      icon: Droplets,
      label: "Total Liters Sold",
      value: "1,470 L",
      iconBg: "bg-cyan-50",
      iconColor: "text-cyan-600",
    },
    {
      icon: Wallet,
      label: "Payment Breakdown",
      value: "₨ 4,22,050",
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
      sub: [
        <span key="cash" className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium">
          Cash ₨ 3,12,250
        </span>,
        <span key="credit" className="text-xs bg-orange-50 text-orange-700 px-2 py-0.5 rounded-full font-medium">
          Credit ₨ 79,500
        </span>,
        <span key="card" className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-medium">
          Card ₨ 30,300
        </span>,
      ],
    },
    {
      icon: BarChart2,
      label: "Gross Profit Today",
      value: "₨ 28,160",
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Sales</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Fuel Station ERP · Sales Management &amp; Ledger
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm hover:bg-gray-50 transition-colors shadow-sm">
            <RefreshCw size={14} /> Refresh
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors shadow-sm">
            <Plus size={14} /> New Sale
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3.5 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 -mb-px ${
                activeTab === tab
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="p-5">
          {activeTab === "Sales Ledger" && <SalesLedger />}
          {activeTab === "New Cash Sale" && <SaleForm isCredit={false} />}
          {activeTab === "Credit Sale (Udhar)" && <SaleForm isCredit={true} />}
          {activeTab === "Sale Reversal" && <SaleReversal />}
        </div>
      </div>
    </div>
  );
}
