import { useState } from "react";
import {
  Users,
  CreditCard,
  AlertTriangle,
  AlertCircle,
  Search,
  Plus,
  Eye,
  FileText,
  Printer,
  Download,
  ChevronDown,
  Truck,
  Building2,
  User,
  Landmark,
  CheckCircle,
  XCircle,
  Edit,
  Save,
  RotateCcw,
  DollarSign,
  Calendar,
  Phone,
  MapPin,
  Hash,
} from "lucide-react";

const TABS = [
  "Customer List",
  "Add/Edit Customer",
  "Credit Ledger",
  "Customer Payments",
  "AR Aging Report",
  "Fleet Vehicles",
];

const customers = [
  {
    id: 1,
    name: "Al-Noor Transport",
    type: "FLEET",
    phone: "0300-1234567",
    creditLimit: 100000,
    currentBalance: 45000,
    status: "ACTIVE",
  },
  {
    id: 2,
    name: "Govt Hospital",
    type: "GOVERNMENT",
    phone: "042-1234567",
    creditLimit: 500000,
    currentBalance: 280000,
    status: "ACTIVE",
  },
  {
    id: 3,
    name: "Hamid Khan",
    type: "INDIVIDUAL",
    phone: "0321-9876543",
    creditLimit: 25000,
    currentBalance: 22000,
    status: "SUSPENDED",
  },
  {
    id: 4,
    name: "City Logistics",
    type: "COMPANY",
    phone: "0311-5556789",
    creditLimit: 200000,
    currentBalance: 198000,
    status: "ACTIVE",
  },
];

const ledgerData = {
  "Al-Noor Transport": [
    { date: "01-Oct", ref: "TXN-001", desc: "PMG Sale - 100L", debit: 28500, credit: null, balance: 28500 },
    { date: "05-Oct", ref: "RCP-021", desc: "Payment Received", debit: null, credit: 10000, balance: 18500 },
    { date: "10-Oct", ref: "TXN-045", desc: "HSD Sale - 200L", debit: 58000, credit: null, balance: 76500 },
    { date: "15-Oct", ref: "TXN-062", desc: "PMG Sale - 50L", debit: 14250, credit: null, balance: 90750 },
    { date: "20-Oct", ref: "RCP-034", desc: "Payment Received", debit: null, credit: 45750, balance: 45000 },
  ],
  "Govt Hospital": [
    { date: "02-Oct", ref: "TXN-010", desc: "HSD Sale - 500L", debit: 145000, credit: null, balance: 145000 },
    { date: "08-Oct", ref: "TXN-022", desc: "PMG Sale - 300L", debit: 85500, credit: null, balance: 230500 },
    { date: "12-Oct", ref: "RCP-019", desc: "Payment Received", debit: null, credit: 50000, balance: 180500 },
    { date: "18-Oct", ref: "TXN-058", desc: "HSD Sale - 350L", debit: 101500, credit: null, balance: 282000 },
    { date: "20-Oct", ref: "RCP-025", desc: "Payment Received", debit: null, credit: 2000, balance: 280000 },
  ],
  "Hamid Khan": [
    { date: "05-Oct", ref: "TXN-015", desc: "PMG Sale - 20L", debit: 5700, credit: null, balance: 5700 },
    { date: "10-Oct", ref: "TXN-031", desc: "PMG Sale - 30L", debit: 8550, credit: null, balance: 14250 },
    { date: "15-Oct", ref: "TXN-049", desc: "PMG Sale - 25L", debit: 7125, credit: null, balance: 21375 },
    { date: "18-Oct", ref: "RCP-010", desc: "Payment Received", debit: null, credit: 1000, balance: 20375 },
    { date: "22-Oct", ref: "TXN-071", desc: "PMG Sale - 5L", debit: 1425, credit: null, balance: 21800 },
  ],
};

const recentPayments = [
  { date: "20-Oct", customer: "Al-Noor Transport", amount: 45750, method: "Bank Transfer", ref: "TRF-2024-089" },
  { date: "18-Oct", customer: "Govt Hospital", amount: 100000, method: "Cheque", ref: "CHQ-00234" },
];

const agingData = [
  { customer: "Al-Noor Transport", current: 14250, d1_30: 30750, d31_60: 0, d61_90: 0, d90plus: 0, total: 45000 },
  { customer: "Govt Hospital", current: 0, d1_30: 180000, d31_60: 80000, d61_90: 20000, d90plus: 0, total: 280000 },
  { customer: "Hamid Khan", current: 0, d1_30: 0, d31_60: 12000, d61_90: 8000, d90plus: 2000, total: 22000 },
  { customer: "City Logistics", current: 148000, d1_30: 50000, d31_60: 0, d61_90: 0, d90plus: 0, total: 198000 },
];

const fleetVehicles = {
  "Al-Noor Transport": [
    { reg: "LEA-1234", type: "Truck", driver: "Muhammad Raza", fuelLimit: "200L/fill", odometer: "45,230 km", authorized: true },
    { reg: "LEB-5678", type: "Pickup", driver: "Asif Khan", fuelLimit: "50L/fill", odometer: "12,890 km", authorized: true },
    { reg: "LEC-9012", type: "Van", driver: "—", fuelLimit: "40L/fill", odometer: "8,450 km", authorized: false },
  ],
  "City Logistics": [
    { reg: "LCD-3456", type: "Truck", driver: "Tariq Mehmood", fuelLimit: "250L/fill", odometer: "78,100 km", authorized: true },
    { reg: "LCE-7890", type: "Bus", driver: "Naveed Ahmed", fuelLimit: "120L/fill", odometer: "34,560 km", authorized: true },
  ],
};

const fmt = (n) =>
  n === null || n === undefined
    ? "—"
    : "₨" + n.toLocaleString("en-PK");

function getBarColor(pct) {
  if (pct < 60) return "bg-green-500";
  if (pct < 80) return "bg-yellow-400";
  if (pct <= 100) return "bg-orange-500";
  return "bg-red-600";
}

function getTypeIcon(type) {
  switch (type) {
    case "FLEET": return <Truck className="w-3.5 h-3.5" />;
    case "GOVERNMENT": return <Landmark className="w-3.5 h-3.5" />;
    case "COMPANY": return <Building2 className="w-3.5 h-3.5" />;
    default: return <User className="w-3.5 h-3.5" />;
  }
}

function getTypeBadge(type) {
  const map = {
    FLEET: "bg-blue-100 text-blue-700",
    GOVERNMENT: "bg-purple-100 text-purple-700",
    COMPANY: "bg-indigo-100 text-indigo-700",
    INDIVIDUAL: "bg-gray-100 text-gray-700",
  };
  return map[type] || "bg-gray-100 text-gray-700";
}

function getStatusBadge(status) {
  const map = {
    ACTIVE: "bg-green-100 text-green-700",
    SUSPENDED: "bg-amber-100 text-amber-700",
    BLOCKED: "bg-red-100 text-red-700",
  };
  return map[status] || "bg-gray-100 text-gray-700";
}

// ─── Quick Stat Card ──────────────────────────────────────────────────────────
function StatCard({ icon, label, value, sub, barPct, barColor, accent }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</span>
        <span className={`p-2 rounded-lg ${accent}`}>{icon}</span>
      </div>
      <p className="text-xl font-bold text-gray-800">{value}</p>
      {sub && <p className="text-xs text-gray-500">{sub}</p>}
      {barPct !== undefined && (
        <div className="w-full bg-gray-100 rounded-full h-1.5 mt-1">
          <div
            className={`h-1.5 rounded-full ${barColor}`}
            style={{ width: `${Math.min(barPct, 100)}%` }}
          />
        </div>
      )}
    </div>
  );
}

// ─── Customer List Tab ────────────────────────────────────────────────────────
function CustomerListTab() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = customers.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search);
    const matchType = typeFilter === "All" || c.type === typeFilter.toUpperCase();
    const matchStatus = statusFilter === "All" || c.status === statusFilter.toUpperCase();
    return matchSearch && matchType && matchStatus;
  });

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search by name or phone…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          {["All", "Individual", "Company", "Fleet", "Government"].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {["All", "Active", "Suspended", "Blocked"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {["Name", "Type", "Phone", "Credit Limit", "Current Balance", "Available", "Status", "Actions"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((c) => {
                const available = c.creditLimit - c.currentBalance;
                const pct = Math.round((c.currentBalance / c.creditLimit) * 100);
                const barColor = getBarColor(pct);
                return (
                  <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-800">{c.name}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${getTypeBadge(c.type)}`}>
                        {getTypeIcon(c.type)}
                        {c.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{c.phone}</td>
                    <td className="px-4 py-3 text-gray-700">{fmt(c.creditLimit)}</td>
                    <td className="px-4 py-3 text-gray-700">{fmt(c.currentBalance)}</td>
                    <td className="px-4 py-3 min-w-36">
                      <div className="flex items-center gap-2">
                        <div className="flex-1">
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-gray-600">{fmt(available)}</span>
                            {pct >= 80 && <AlertTriangle className="w-3.5 h-3.5 text-orange-500" />}
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-1.5">
                            <div
                              className={`h-1.5 rounded-full ${barColor}`}
                              style={{ width: `${Math.min(pct, 100)}%` }}
                            />
                          </div>
                          <p className="text-xs text-gray-400 mt-0.5">{pct}% used</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold ${getStatusBadge(c.status)}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button className="inline-flex items-center gap-1 px-2 py-1 text-xs text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                          <Eye className="w-3.5 h-3.5" /> View
                        </button>
                        <button className="inline-flex items-center gap-1 px-2 py-1 text-xs text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                          <FileText className="w-3.5 h-3.5" /> Statement
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Add/Edit Customer Tab ────────────────────────────────────────────────────
function AddEditCustomerTab() {
  const [form, setForm] = useState({
    name: "",
    type: "Individual",
    company: "",
    phone: "",
    address: "",
    ntn: "",
    creditLimit: "",
    paymentTerms: "30 days",
    openingBalance: "",
    status: "Active",
  });

  const showCompany = form.type === "Company" || form.type === "Fleet";

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleReset = () =>
    setForm({
      name: "", type: "Individual", company: "", phone: "",
      address: "", ntn: "", creditLimit: "", paymentTerms: "30 days",
      openingBalance: "", status: "Active",
    });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-base font-semibold text-gray-800 mb-5">Customer Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
        {/* LEFT COLUMN */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Customer Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter customer name"
                value={form.name}
                onChange={handleChange("name")}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Customer Type</label>
            <select
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.type}
              onChange={handleChange("type")}
            >
              {["Individual", "Company", "Fleet", "Government"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>

          {showCompany && (
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Company Name</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter company name"
                  value={form.company}
                  onChange={handleChange("company")}
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Phone</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="03XX-XXXXXXX"
                value={form.phone}
                onChange={handleChange("phone")}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Address</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <textarea
                rows={3}
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Street address, city"
                value={form.address}
                onChange={handleChange("address")}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">NTN Number</label>
            <div className="relative">
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="NTN-XXXXXXX"
                value={form.ntn}
                onChange={handleChange("ntn")}
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Credit Limit (₨)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-medium">₨</span>
              <input
                type="number"
                className="w-full pl-8 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0"
                value={form.creditLimit}
                onChange={handleChange("creditLimit")}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Payment Terms</label>
            <select
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.paymentTerms}
              onChange={handleChange("paymentTerms")}
            >
              {["15 days", "30 days", "45 days", "60 days"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Opening Balance (₨)
              <span className="ml-2 text-xs text-gray-400 font-normal">at system go-live date</span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-medium">₨</span>
              <input
                type="number"
                className="w-full pl-8 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0"
                value={form.openingBalance}
                onChange={handleChange("openingBalance")}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Account Status</label>
            <select
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.status}
              onChange={handleChange("status")}
            >
              {["Active", "Suspended", "Blocked"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
              <Save className="w-4 h-4" /> Save Customer
            </button>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Credit Ledger Tab ────────────────────────────────────────────────────────
function CreditLedgerTab() {
  const [selected, setSelected] = useState("Al-Noor Transport");
  const ledger = ledgerData[selected] || [];
  const customer = customers.find((c) => c.name === selected);
  const available = customer ? customer.creditLimit - customer.currentBalance : 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-600">Select Customer:</label>
          <select
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          >
            {Object.keys(ledgerData).map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-800 text-white text-sm font-medium rounded-lg transition-colors">
          <Printer className="w-4 h-4" /> Print Statement
        </button>
      </div>

      {/* Profile Summary */}
      {customer && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 grid grid-cols-2 sm:grid-cols-5 gap-4">
          {[
            { label: "Credit Limit", value: fmt(customer.creditLimit), color: "text-gray-800" },
            { label: "Current Balance", value: fmt(customer.currentBalance), color: "text-red-600" },
            { label: "Available Credit", value: fmt(available), color: available < 0 ? "text-red-600" : "text-green-600" },
            { label: "Status", value: customer.status, color: customer.status === "ACTIVE" ? "text-green-600" : "text-amber-600" },
            { label: "Payment Terms", value: "30 days", color: "text-blue-600" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-xs text-gray-500 mb-1">{item.label}</p>
              <p className={`text-sm font-bold ${item.color}`}>{item.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Ledger Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {["Date", "Ref #", "Description", "Debit (Sale)", "Credit (Payment)", "Balance"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {ledger.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-500">{row.date}</td>
                  <td className="px-4 py-3 text-blue-600 font-medium">{row.ref}</td>
                  <td className="px-4 py-3 text-gray-700">{row.desc}</td>
                  <td className="px-4 py-3 text-red-600 font-medium">
                    {row.debit ? fmt(row.debit) : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-4 py-3 text-green-600 font-medium">
                    {row.credit ? fmt(row.credit) : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-4 py-3 font-semibold text-gray-800">{fmt(row.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Customer Payments Tab ────────────────────────────────────────────────────
function CustomerPaymentsTab() {
  const [payForm, setPayForm] = useState({
    customer: "Al-Noor Transport",
    date: "",
    amount: "",
    method: "Cash",
    refNo: "",
    notes: "",
  });

  const showRef = payForm.method === "Cheque" || payForm.method === "Bank Transfer";

  const handleChange = (field) => (e) =>
    setPayForm((prev) => ({ ...prev, [field]: e.target.value }));

  const invoices = {
    "Al-Noor Transport": [{ ref: "TXN-045", date: "10-Oct", original: 58000, outstanding: 58000 }],
    "Govt Hospital": [
      { ref: "TXN-058", date: "18-Oct", original: 101500, outstanding: 101500 },
      { ref: "TXN-022", date: "08-Oct", original: 85500, outstanding: 85500 },
    ],
    "Hamid Khan": [{ ref: "TXN-071", date: "22-Oct", original: 1425, outstanding: 1425 }],
  };

  const currentInvoices = invoices[payForm.customer] || [];

  return (
    <div className="space-y-5">
      {/* Payment Form */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-base font-semibold text-gray-800 mb-5">Record Payment</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Customer</label>
            <select
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={payForm.customer}
              onChange={handleChange("customer")}
            >
              {customers.map((c) => <option key={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Receipt Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="date"
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={payForm.date}
                onChange={handleChange("date")}
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Amount Received (₨)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-medium">₨</span>
              <input
                type="number"
                className="w-full pl-8 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0"
                value={payForm.amount}
                onChange={handleChange("amount")}
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Payment Method</label>
            <select
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={payForm.method}
              onChange={handleChange("method")}
            >
              {["Cash", "Cheque", "Bank Transfer", "Online"].map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </div>
          {showRef && (
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                {payForm.method === "Cheque" ? "Cheque No" : "Bank Reference"}
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={payForm.method === "Cheque" ? "CHQ-XXXXX" : "TRF-XXXXXXXX"}
                value={payForm.refNo}
                onChange={handleChange("refNo")}
              />
            </div>
          )}
          <div className={showRef ? "md:col-span-1" : "md:col-span-2"}>
            <label className="block text-xs font-medium text-gray-600 mb-1">Notes</label>
            <textarea
              rows={2}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Optional notes…"
              value={payForm.notes}
              onChange={handleChange("notes")}
            />
          </div>
        </div>

        {/* Invoice Allocation */}
        {currentInvoices.length > 0 && (
          <div className="mt-5">
            <h4 className="text-sm font-semibold text-gray-700 mb-3">Invoice Allocation</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 rounded-lg">
                    {["Invoice / Sale Ref", "Date", "Original Amount", "Outstanding", "Allocate (₨)"].map((h) => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-3 py-2">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentInvoices.map((inv, i) => (
                    <tr key={i} className="border-t border-gray-100">
                      <td className="px-3 py-2 text-blue-600 font-medium">{inv.ref}</td>
                      <td className="px-3 py-2 text-gray-500">{inv.date}</td>
                      <td className="px-3 py-2 text-gray-700">{fmt(inv.original)}</td>
                      <td className="px-3 py-2 text-red-600 font-medium">{fmt(inv.outstanding)}</td>
                      <td className="px-3 py-2">
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-gray-400">₨</span>
                          <input
                            type="number"
                            className="w-32 pl-6 pr-2 py-1 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="0"
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="mt-5">
          <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors">
            <Save className="w-4 h-4" /> Save Payment
          </button>
        </div>
      </div>

      {/* Recent Payments */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-800">Recent Payments</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                {["Date", "Customer", "Amount", "Method", "Reference", "Actions"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentPayments.map((p, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-500">{p.date}</td>
                  <td className="px-4 py-3 text-gray-800 font-medium">{p.customer}</td>
                  <td className="px-4 py-3 text-green-600 font-semibold">{fmt(p.amount)}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                      {p.method}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{p.ref}</td>
                  <td className="px-4 py-3">
                    <button className="inline-flex items-center gap-1 px-2 py-1 text-xs text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                      <Eye className="w-3.5 h-3.5" /> View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── AR Aging Report Tab ──────────────────────────────────────────────────────
function ARAgingTab() {
  const totals = agingData.reduce(
    (acc, r) => ({
      current: acc.current + r.current,
      d1_30: acc.d1_30 + r.d1_30,
      d31_60: acc.d31_60 + r.d31_60,
      d61_90: acc.d61_90 + r.d61_90,
      d90plus: acc.d90plus + r.d90plus,
      total: acc.total + r.total,
    }),
    { current: 0, d1_30: 0, d31_60: 0, d61_90: 0, d90plus: 0, total: 0 }
  );

  const cellClass = (value, bucket) => {
    if (!value) return "text-gray-400";
    if (bucket === "d31_60") return "text-yellow-600 font-medium";
    if (bucket === "d61_90") return "text-orange-600 font-medium";
    if (bucket === "d90plus") return "text-red-600 font-semibold";
    return "text-gray-700";
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-base font-semibold text-gray-800">Accounts Receivable Aging Report</h3>
        <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">Customer</th>
                <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">Current</th>
                <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">1–30 Days</th>
                <th className="text-right text-xs font-semibold text-yellow-600 uppercase tracking-wide px-4 py-3">31–60 Days</th>
                <th className="text-right text-xs font-semibold text-orange-600 uppercase tracking-wide px-4 py-3">61–90 Days</th>
                <th className="text-right text-xs font-semibold text-red-600 uppercase tracking-wide px-4 py-3">90+ Days</th>
                <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {agingData.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-800">{row.customer}</td>
                  <td className={`px-4 py-3 text-right ${cellClass(row.current, "current")}`}>{row.current ? fmt(row.current) : "—"}</td>
                  <td className={`px-4 py-3 text-right ${cellClass(row.d1_30, "d1_30")}`}>{row.d1_30 ? fmt(row.d1_30) : "—"}</td>
                  <td className={`px-4 py-3 text-right ${cellClass(row.d31_60, "d31_60")}`}>{row.d31_60 ? fmt(row.d31_60) : "—"}</td>
                  <td className={`px-4 py-3 text-right ${cellClass(row.d61_90, "d61_90")}`}>{row.d61_90 ? fmt(row.d61_90) : "—"}</td>
                  <td className={`px-4 py-3 text-right ${cellClass(row.d90plus, "d90plus")}`}>{row.d90plus ? fmt(row.d90plus) : "—"}</td>
                  <td className="px-4 py-3 text-right font-semibold text-gray-800">{fmt(row.total)}</td>
                </tr>
              ))}
              {/* Totals row */}
              <tr className="bg-gray-50 border-t-2 border-gray-200">
                <td className="px-4 py-3 font-bold text-gray-800">TOTALS</td>
                <td className="px-4 py-3 text-right font-bold text-gray-800">{fmt(totals.current)}</td>
                <td className="px-4 py-3 text-right font-bold text-gray-800">{fmt(totals.d1_30)}</td>
                <td className="px-4 py-3 text-right font-bold text-yellow-700">{fmt(totals.d31_60)}</td>
                <td className="px-4 py-3 text-right font-bold text-orange-700">{fmt(totals.d61_90)}</td>
                <td className="px-4 py-3 text-right font-bold text-red-700">{fmt(totals.d90plus)}</td>
                <td className="px-4 py-3 text-right font-bold text-gray-900">{fmt(totals.total)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-gray-200 inline-block" /> Current / 1–30 days</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-yellow-400 inline-block" /> 31–60 days</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-orange-500 inline-block" /> 61–90 days</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-red-600 inline-block" /> 90+ days</span>
      </div>
    </div>
  );
}

// ─── Fleet Vehicles Tab ───────────────────────────────────────────────────────
function FleetVehiclesTab() {
  const fleetCustomers = ["Al-Noor Transport", "City Logistics"];
  const [selected, setSelected] = useState("Al-Noor Transport");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newVehicle, setNewVehicle] = useState({
    reg: "", type: "", driver: "", fuelLimit: "", authorized: false,
  });

  const vehicles = fleetVehicles[selected] || [];

  const handleChange = (field) => (e) =>
    setNewVehicle((prev) => ({
      ...prev,
      [field]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-600">Fleet Customer:</label>
          <select
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selected}
            onChange={(e) => { setSelected(e.target.value); setShowAddForm(false); }}
          >
            {fleetCustomers.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" /> {showAddForm ? "Cancel" : "Add Vehicle"}
        </button>
      </div>

      {/* Add Vehicle Inline Form */}
      {showAddForm && (
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
          <h4 className="text-sm font-semibold text-gray-800 mb-4">Add New Vehicle</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Reg No</label>
              <input
                type="text"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                placeholder="LEA-XXXX"
                value={newVehicle.reg}
                onChange={handleChange("reg")}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Vehicle Type</label>
              <input
                type="text"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                placeholder="Truck / Pickup / Van…"
                value={newVehicle.type}
                onChange={handleChange("type")}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Driver Name</label>
              <input
                type="text"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                placeholder="Driver full name"
                value={newVehicle.driver}
                onChange={handleChange("driver")}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Fuel Limit per Fill (L)</label>
              <input
                type="number"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                placeholder="0"
                value={newVehicle.fuelLimit}
                onChange={handleChange("fuelLimit")}
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500"
                  checked={newVehicle.authorized}
                  onChange={handleChange("authorized")}
                />
                <span className="text-sm text-gray-700">Authorized</span>
              </label>
            </div>
            <div className="flex items-end">
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors w-full justify-center">
                <Save className="w-4 h-4" /> Save Vehicle
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Vehicle Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-800">
            Vehicles — {selected}
            <span className="ml-2 text-xs text-gray-500 font-normal">({vehicles.length} registered)</span>
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {["Reg No", "Type", "Driver", "Fuel Limit / Fill", "Last Odometer", "Authorized", "Actions"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {vehicles.map((v, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-mono font-semibold text-gray-800">{v.reg}</td>
                  <td className="px-4 py-3 text-gray-700">{v.type}</td>
                  <td className="px-4 py-3 text-gray-600">{v.driver}</td>
                  <td className="px-4 py-3 text-blue-700 font-medium">{v.fuelLimit}</td>
                  <td className="px-4 py-3 text-gray-600">{v.odometer}</td>
                  <td className="px-4 py-3">
                    {v.authorized ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                        <CheckCircle className="w-3.5 h-3.5" /> YES
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                        <XCircle className="w-3.5 h-3.5" /> NO
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <button className="inline-flex items-center gap-1 px-2 py-1 text-xs text-gray-600 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors">
                      <Edit className="w-3.5 h-3.5" /> Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Customers() {
  const [activeTab, setActiveTab] = useState("Customer List");

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-screen-xl mx-auto space-y-6">

        {/* Page Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Customers & Udhar (Credit)</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage customer accounts, credit limits, and receivables</p>
          </div>
          <button
            onClick={() => setActiveTab("Add/Edit Customer")}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" /> Add Customer
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            label="Total Customers"
            value="48"
            sub="4 fleet · 2 government · 42 others"
            icon={<Users className="w-5 h-5 text-blue-600" />}
            accent="bg-blue-50"
          />
          <StatCard
            label="Active Credit Utilization"
            value="₨8,42,000 / ₨20,00,000"
            sub="42% utilized across all accounts"
            barPct={42}
            barColor="bg-blue-500"
            icon={<CreditCard className="w-5 h-5 text-indigo-600" />}
            accent="bg-indigo-50"
          />
          <StatCard
            label="Overdue > 30 Days"
            value="₨1,24,000"
            sub="Requires follow-up"
            icon={<AlertTriangle className="w-5 h-5 text-amber-500" />}
            accent="bg-amber-50"
          />
          <StatCard
            label="Overdue > 60 Days"
            value="₨42,000"
            sub="High-risk overdue balance"
            icon={<AlertCircle className="w-5 h-5 text-red-600" />}
            accent="bg-red-50"
          />
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex gap-1 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === "Customer List" && <CustomerListTab />}
          {activeTab === "Add/Edit Customer" && <AddEditCustomerTab />}
          {activeTab === "Credit Ledger" && <CreditLedgerTab />}
          {activeTab === "Customer Payments" && <CustomerPaymentsTab />}
          {activeTab === "AR Aging Report" && <ARAgingTab />}
          {activeTab === "Fleet Vehicles" && <FleetVehiclesTab />}
        </div>
      </div>
    </div>
  );
}
