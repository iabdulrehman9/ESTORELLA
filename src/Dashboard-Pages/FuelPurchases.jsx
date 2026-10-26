import { useState } from "react";
import {
  Fuel,
  Package,
  ClipboardCheck,
  AlertTriangle,
  Users,
  Plus,
  Eye,
  Edit2,
  Trash2,
  Upload,
  CheckCircle,
  XCircle,
  FileText,
  Filter,
  ChevronDown,
} from "lucide-react";

// ─── Sample Data ─────────────────────────────────────────────────────────────
const PURCHASES = [
  {
    id: 1,
    invoiceNo: "INV-2024-008",
    biltyNo: "BLT-442",
    date: "25-Oct-24",
    supplier: "PSO",
    fuelType: "PMG",
    biltyL: 5000,
    receivedL: 4987,
    transitLoss: 13,
    amount: "₨14,24,950",
    status: "POSTED",
  },
  {
    id: 2,
    invoiceNo: "INV-2024-007",
    biltyNo: "BLT-441",
    date: "22-Oct-24",
    supplier: "Shell",
    fuelType: "HSD",
    biltyL: 8000,
    receivedL: 8000,
    transitLoss: 0,
    amount: "₨23,20,000",
    status: "POSTED",
  },
  {
    id: 3,
    invoiceNo: "INV-2024-009",
    biltyNo: "BLT-445",
    date: "26-Oct-24",
    supplier: "PSO",
    fuelType: "HSD",
    biltyL: 6000,
    receivedL: null,
    transitLoss: null,
    amount: "₨17,40,000",
    status: "DRAFT",
  },
];

const SUPPLIERS_DATA = [
  {
    id: 1,
    name: "PSO",
    type: "OMC",
    contact: "051-111-111-111",
    ntn: "NTN-12345",
    creditTerms: "30 Days",
    status: "ACTIVE",
  },
  {
    id: 2,
    name: "Shell Pakistan",
    type: "OMC",
    contact: "021-111-222-333",
    ntn: "NTN-67890",
    creditTerms: "15 Days",
    status: "ACTIVE",
  },
  {
    id: 3,
    name: "Hascol Petroleum",
    type: "OMC",
    contact: "021-333-444-555",
    ntn: "NTN-24680",
    creditTerms: "30 Days",
    status: "ACTIVE",
  },
];

const DEBIT_NOTES = [
  {
    invoiceNo: "INV-2024-001",
    supplier: "PSO",
    date: "25-Oct-24",
    biltyL: 5000,
    receivedL: 4987,
    transitLossL: 13,
    lossPercent: "0.26%",
    debitNote: "YES",
    amount: "₨3,380",
    status: "ISSUED",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const STATUS_BADGE = {
  DRAFT: "bg-gray-100 text-gray-600",
  INSPECTED: "bg-blue-100 text-blue-600",
  POSTED: "bg-green-100 text-green-600",
  CANCELLED: "bg-red-100 text-red-600",
  ACTIVE: "bg-green-100 text-green-600",
  INACTIVE: "bg-red-100 text-red-600",
  ISSUED: "bg-amber-100 text-amber-600",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${STATUS_BADGE[status] || "bg-gray-100 text-gray-600"}`}
    >
      {status}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={22} className="text-white" />
      </div>
      <div>
        <p className="text-xs text-gray-500 font-medium">{label}</p>
        <p className="text-xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}

// ─── Tab: Purchases List ──────────────────────────────────────────────────────
function PurchasesList() {
  const [filters, setFilters] = useState({
    dateFrom: "",
    dateTo: "",
    supplier: "",
    fuelType: "",
    status: "",
  });

  const filtered = PURCHASES.filter((p) => {
    if (filters.supplier && p.supplier !== filters.supplier) return false;
    if (filters.fuelType && p.fuelType !== filters.fuelType) return false;
    if (filters.status && p.status !== filters.status) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Filter Row */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
        <div className="flex flex-wrap gap-3 items-end">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500 font-medium">Date From</label>
            <input
              type="date"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filters.dateFrom}
              onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500 font-medium">Date To</label>
            <input
              type="date"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filters.dateTo}
              onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500 font-medium">Supplier</label>
            <select
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filters.supplier}
              onChange={(e) => setFilters({ ...filters, supplier: e.target.value })}
            >
              <option value="">All Suppliers</option>
              <option value="PSO">PSO</option>
              <option value="Shell">Shell</option>
              <option value="Hascol">Hascol</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500 font-medium">Fuel Type</label>
            <select
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filters.fuelType}
              onChange={(e) => setFilters({ ...filters, fuelType: e.target.value })}
            >
              <option value="">All Fuels</option>
              <option value="PMG">PMG Petrol</option>
              <option value="HSD">HSD Diesel</option>
              <option value="HOBC">HOBC Super</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500 font-medium">Status</label>
            <select
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            >
              <option value="">All Statuses</option>
              <option value="DRAFT">Draft</option>
              <option value="INSPECTED">Inspected</option>
              <option value="POSTED">Posted</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
          <button
            onClick={() => setFilters({ dateFrom: "", dateTo: "", supplier: "", fuelType: "", status: "" })}
            className="flex items-center gap-1.5 px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
          >
            <Filter size={14} />
            Clear
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {[
                  "Invoice No", "Bilty No", "Date", "Supplier", "Fuel Type",
                  "Bilty L", "Received L", "Transit Loss", "Amount", "Status", "Actions"
                ].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 font-medium text-blue-600">{p.invoiceNo}</td>
                  <td className="px-4 py-3 text-gray-600">{p.biltyNo}</td>
                  <td className="px-4 py-3 text-gray-600">{p.date}</td>
                  <td className="px-4 py-3 font-medium">{p.supplier}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded text-xs font-semibold bg-blue-50 text-blue-700">{p.fuelType}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-700">{p.biltyL.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-700">{p.receivedL !== null ? p.receivedL.toLocaleString() : "—"}</td>
                  <td className={`px-4 py-3 font-medium ${p.transitLoss > 0 ? "text-red-600" : "text-gray-500"}`}>
                    {p.transitLoss !== null ? `${p.transitLoss}L` : "—"}
                  </td>
                  <td className="px-4 py-3 font-semibold">{p.amount}</td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                  <td className="px-4 py-3">
                    {p.status === "DRAFT" ? (
                      <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition">
                        <ClipboardCheck size={13} /> Inspect
                      </button>
                    ) : (
                      <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                        <Eye size={13} /> View
                      </button>
                    )}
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

// ─── Tab: New Purchase Entry ──────────────────────────────────────────────────
function NewPurchaseEntry() {
  const [form, setForm] = useState({
    supplier: "",
    invoiceNo: "",
    biltyNo: "",
    invoiceDate: "",
    deliveryDate: "",
    fuelType: "",
    targetTank: "",
    biltyLiters: "",
    orderedLiters: "",
    ratePerLiter: "",
    freightCost: "0",
    otherCosts: "0",
    document: null,
  });

  const totalAmount =
    (parseFloat(form.biltyLiters) || 0) * (parseFloat(form.ratePerLiter) || 0) +
    (parseFloat(form.freightCost) || 0) +
    (parseFloat(form.otherCosts) || 0);

  const set = (field) => (e) =>
    setForm({ ...form, [field]: e.target.type === "file" ? e.target.files[0] : e.target.value });

  return (
    <div className="space-y-5">
      {/* Warning Banner */}
      <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
        <AlertTriangle size={18} className="text-amber-500 mt-0.5 shrink-0" />
        <p className="text-sm text-amber-800">
          <strong>Note:</strong> Posting this receipt will update inventory stock and recalculate AVCO cost.
          The <strong>INSPECTED</strong> status is required before posting.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-base font-semibold text-gray-800 mb-5">Purchase Entry Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Supplier <span className="text-red-500">*</span></label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.supplier} onChange={set("supplier")}>
                <option value="">Select Supplier</option>
                <option value="PSO">PSO</option>
                <option value="Shell">Shell Pakistan</option>
                <option value="Hascol">Hascol Petroleum</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Purchase Invoice No <span className="text-red-500">*</span></label>
              <input type="text" placeholder="e.g. INV-2024-010" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.invoiceNo} onChange={set("invoiceNo")} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bilty Number <span className="text-red-500">*</span></label>
              <input type="text" placeholder="e.g. BLT-450" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.biltyNo} onChange={set("biltyNo")} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Invoice Date</label>
              <input type="date" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.invoiceDate} onChange={set("invoiceDate")} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Date</label>
              <input type="date" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.deliveryDate} onChange={set("deliveryDate")} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fuel Type</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.fuelType} onChange={set("fuelType")}>
                <option value="">Select Fuel Type</option>
                <option value="PMG">PMG Petrol</option>
                <option value="HSD">HSD Diesel</option>
                <option value="HOBC">HOBC Super</option>
                <option value="LPG">LPG</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Target Tank</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.targetTank} onChange={set("targetTank")}>
                <option value="">Select Tank</option>
                <option value="UST-01">UST-01</option>
                <option value="UST-02">UST-02</option>
                <option value="UST-03">UST-03</option>
              </select>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bilty Liters</label>
              <input type="number" placeholder="0" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.biltyLiters} onChange={set("biltyLiters")} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ordered Liters</label>
              <input type="number" placeholder="0" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.orderedLiters} onChange={set("orderedLiters")} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Purchase Rate per Liter (₨)</label>
              <input type="number" placeholder="0.00" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.ratePerLiter} onChange={set("ratePerLiter")} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Freight Cost (₨)</label>
              <input type="number" placeholder="0" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.freightCost} onChange={set("freightCost")} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Other Landed Costs (₨)</label>
              <input type="number" placeholder="0" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.otherCosts} onChange={set("otherCosts")} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Invoice Amount (Auto-computed)</label>
              <div className="w-full border border-gray-200 bg-gray-50 rounded-lg px-3 py-2.5 text-sm font-semibold text-gray-800">
                ₨ {totalAmount.toLocaleString("en-PK", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Document Upload (Invoice Scan)</label>
              <label className="flex items-center gap-2 w-full border border-dashed border-gray-300 rounded-lg px-3 py-3 text-sm text-gray-500 cursor-pointer hover:border-blue-400 hover:text-blue-500 transition">
                <Upload size={15} />
                {form.document ? form.document.name : "Click to upload PDF/Image"}
                <input type="file" accept=".pdf,image/*" className="hidden" onChange={set("document")} />
              </label>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6 pt-5 border-t border-gray-100">
          <button className="px-5 py-2.5 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
            Save as Draft
          </button>
          <button className="px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition flex items-center gap-2">
            <ClipboardCheck size={15} />
            Proceed to Inspection
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Tab: 3-Point Inspection ──────────────────────────────────────────────────
function ThreePointInspection() {
  const [selectedPurchase, setSelectedPurchase] = useState("");
  const [waterPaste, setWaterPaste] = useState("");
  const [preDropCm, setPreDropCm] = useState("");
  const [inspectorName, setInspectorName] = useState("");
  const [postDropCm, setPostDropCm] = useState("");
  const [salesDuring, setSalesDuring] = useState("0");
  const [notes, setNotes] = useState("");

  const BILTY_LITERS = 6000; // Demo default

  const preDropL = preDropCm !== "" ? parseFloat(preDropCm) * 50 : null;
  const postDropL = postDropCm !== "" ? parseFloat(postDropCm) * 50 : null;
  const actualReceived =
    preDropL !== null && postDropL !== null
      ? (postDropL - preDropL) + (parseFloat(salesDuring) || 0)
      : null;
  const transitLoss = actualReceived !== null ? BILTY_LITERS - actualReceived : null;
  const transitLossPct = transitLoss !== null ? (transitLoss / BILTY_LITERS) * 100 : null;

  const waterVal = parseFloat(waterPaste);
  const waterTested = waterPaste !== "";
  const waterPassed = waterTested && waterVal <= 25;
  const waterFailed = waterTested && waterVal > 25;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-2xl">🔍</span>
          <h2 className="text-lg font-bold text-gray-800">3-Point Decantation Inspection</h2>
        </div>
        <p className="text-sm text-red-600 font-medium ml-10">
          This inspection MUST be completed before any tanker is allowed to unload.
        </p>
      </div>

      {/* Select Purchase */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Select Purchase (DRAFT)</label>
        <select
          className="w-full md:w-80 border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={selectedPurchase}
          onChange={(e) => setSelectedPurchase(e.target.value)}
        >
          <option value="">— Select a Draft Purchase —</option>
          {PURCHASES.filter((p) => p.status === "DRAFT").map((p) => (
            <option key={p.id} value={p.invoiceNo}>
              {p.invoiceNo} | {p.supplier} | {p.fuelType} | {p.biltyL.toLocaleString()}L
            </option>
          ))}
        </select>
      </div>

      {/* Inspection Points */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Point 1 */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">1</div>
            <h3 className="font-semibold text-gray-800">Water Paste Test</h3>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Water Paste Reading (mm)</label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 10"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={waterPaste}
              onChange={(e) => setWaterPaste(e.target.value)}
            />
          </div>
          {waterFailed && (
            <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg p-3">
              <XCircle size={16} className="text-red-600 mt-0.5 shrink-0" />
              <p className="text-xs font-semibold text-red-700">
                🚫 DELIVERY BLOCKED. Water contamination detected. Do not unload.
              </p>
            </div>
          )}
          {waterPassed && (
            <div className="flex items-start gap-2 bg-green-50 border border-green-200 rounded-lg p-3">
              <CheckCircle size={16} className="text-green-600 mt-0.5 shrink-0" />
              <p className="text-xs font-semibold text-green-700">✅ PASSED — Proceed to pre-drop dip</p>
            </div>
          )}
        </div>

        {/* Point 2 */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">2</div>
            <h3 className="font-semibold text-gray-800">Pre-Drop Dip</h3>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pre-Drop Dip Reading (cm)</label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 80"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={preDropCm}
              onChange={(e) => setPreDropCm(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pre-Drop Liters (computed)</label>
            <div className="w-full border border-gray-200 bg-gray-50 rounded-lg px-3 py-2.5 text-sm font-semibold text-gray-800">
              {preDropL !== null ? `${preDropL.toLocaleString()} L` : "—"}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Inspector Name</label>
            <input
              type="text"
              placeholder="Full name"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={inspectorName}
              onChange={(e) => setInspectorName(e.target.value)}
            />
          </div>
        </div>

        {/* Point 3 */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">3</div>
            <h3 className="font-semibold text-gray-800">Post-Drop Dip</h3>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Post-Drop Dip Reading (cm)</label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 200"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={postDropCm}
              onChange={(e) => setPostDropCm(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Post-Drop Liters (auto)</label>
            <div className="w-full border border-gray-200 bg-gray-50 rounded-lg px-3 py-2.5 text-sm font-semibold text-gray-800">
              {postDropL !== null ? `${postDropL.toLocaleString()} L` : "—"}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sales During Drop (L)</label>
            <input
              type="number"
              min="0"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={salesDuring}
              onChange={(e) => setSalesDuring(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Actual Received Liters (auto)</label>
            <div className="w-full border border-gray-200 bg-gray-50 rounded-lg px-3 py-2.5 text-sm font-semibold text-gray-800">
              {actualReceived !== null ? `${actualReceived.toLocaleString()} L` : "—"}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Transit Loss (L)</label>
              <div className={`w-full border rounded-lg px-3 py-2 text-sm font-semibold ${transitLoss !== null && transitLoss > 0 ? "border-red-200 bg-red-50 text-red-700" : "border-gray-200 bg-gray-50 text-gray-800"}`}>
                {transitLoss !== null ? `${transitLoss.toLocaleString()} L` : "—"}
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Loss %</label>
              <div className={`w-full border rounded-lg px-3 py-2 text-sm font-semibold ${transitLossPct !== null && transitLossPct > 0.20 ? "border-amber-200 bg-amber-50 text-amber-700" : "border-gray-200 bg-gray-50 text-gray-800"}`}>
                {transitLossPct !== null ? `${transitLossPct.toFixed(3)}%` : "—"}
              </div>
            </div>
          </div>
          {transitLossPct !== null && transitLossPct > 0.20 && (
            <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg p-3">
              <AlertTriangle size={15} className="text-amber-500 mt-0.5 shrink-0" />
              <p className="text-xs font-semibold text-amber-700">⚠️ Transit loss &gt; 0.20%. Debit note will be issued to carrier.</p>
            </div>
          )}
        </div>
      </div>

      {/* Notes & Buttons */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Inspection Notes</label>
          <textarea
            rows={3}
            placeholder="Any remarks or observations..."
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
        <div className="flex gap-3 pt-2 border-t border-gray-100">
          <button className="px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition flex items-center gap-2">
            <ClipboardCheck size={15} />
            Submit Inspection
          </button>
          <button
            disabled={!waterPassed}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 transition ${
              waterPassed
                ? "bg-green-600 text-white hover:bg-green-700"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            <Package size={15} />
            Post to Inventory
          </button>
          {!waterPassed && (
            <p className="self-center text-xs text-gray-400">Water paste test must pass before posting</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Tab: Transit Loss & Debit Notes ─────────────────────────────────────────
function TransitLossTab() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <h3 className="text-base font-semibold text-gray-800">Transit Loss & Debit Notes</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {[
                "Invoice No", "Supplier", "Date", "Bilty L", "Received L",
                "Transit Loss L", "Loss %", "Debit Note", "Amount", "Status"
              ].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {DEBIT_NOTES.map((d, i) => (
              <tr key={i} className="hover:bg-gray-50 transition">
                <td className="px-4 py-3 font-medium text-blue-600">{d.invoiceNo}</td>
                <td className="px-4 py-3 font-medium">{d.supplier}</td>
                <td className="px-4 py-3 text-gray-600">{d.date}</td>
                <td className="px-4 py-3 text-gray-700">{d.biltyL.toLocaleString()}L</td>
                <td className="px-4 py-3 text-gray-700">{d.receivedL.toLocaleString()}L</td>
                <td className="px-4 py-3 font-semibold text-red-600">{d.transitLossL}L</td>
                <td className="px-4 py-3 text-amber-600 font-semibold">{d.lossPercent}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-600">
                    {d.debitNote}
                  </span>
                </td>
                <td className="px-4 py-3 font-semibold">{d.amount}</td>
                <td className="px-4 py-3"><StatusBadge status={d.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Tab: Suppliers ───────────────────────────────────────────────────────────
function SuppliersTab() {
  const [suppliers, setSuppliers] = useState(SUPPLIERS_DATA);
  const [showForm, setShowForm] = useState(false);
  const [newSupplier, setNewSupplier] = useState({
    name: "",
    type: "OMC",
    contact: "",
    ntn: "",
    creditTerms: "",
    status: "ACTIVE",
  });

  const setField = (field) => (e) =>
    setNewSupplier({ ...newSupplier, [field]: e.target.value });

  const handleAdd = () => {
    if (!newSupplier.name.trim()) return;
    setSuppliers([...suppliers, { id: Date.now(), ...newSupplier }]);
    setNewSupplier({ name: "", type: "OMC", contact: "", ntn: "", creditTerms: "", status: "ACTIVE" });
    setShowForm(false);
  };

  const handleDelete = (id) => setSuppliers(suppliers.filter((s) => s.id !== id));

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-end">
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={15} />
          {showForm ? "Cancel" : "Add Supplier"}
        </button>
      </div>

      {/* Inline Add Form */}
      {showForm && (
        <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">New Supplier</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Supplier Name <span className="text-red-500">*</span></label>
              <input type="text" placeholder="e.g. Total Energies" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={newSupplier.name} onChange={setField("name")} />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Type</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={newSupplier.type} onChange={setField("type")}>
                <option value="OMC">OMC</option>
                <option value="Distributor">Distributor</option>
                <option value="Independent">Independent</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Contact</label>
              <input type="text" placeholder="021-xxx-xxx-xxx" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={newSupplier.contact} onChange={setField("contact")} />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">NTN</label>
              <input type="text" placeholder="NTN-XXXXX" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={newSupplier.ntn} onChange={setField("ntn")} />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Credit Terms</label>
              <input type="text" placeholder="e.g. 30 Days" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={newSupplier.creditTerms} onChange={setField("creditTerms")} />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={newSupplier.status} onChange={setField("status")}>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 mt-4 pt-4 border-t border-gray-100">
            <button onClick={handleAdd} className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition">
              Save Supplier
            </button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 border border-gray-200 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-50 transition">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {["Name", "Type", "Contact", "NTN", "Credit Terms", "Status", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {suppliers.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 font-semibold text-gray-800">{s.name}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded text-xs font-semibold bg-purple-100 text-purple-700">{s.type}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{s.contact}</td>
                  <td className="px-4 py-3 text-gray-600">{s.ntn}</td>
                  <td className="px-4 py-3 text-gray-600">{s.creditTerms}</td>
                  <td className="px-4 py-3"><StatusBadge status={s.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition">
                        <Edit2 size={14} />
                      </button>
                      <button onClick={() => handleDelete(s.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition">
                        <Trash2 size={14} />
                      </button>
                    </div>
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
export default function FuelPurchases() {
  const [activeTab, setActiveTab] = useState("list");

  const TABS = [
    { id: "list", label: "Purchases List", icon: FileText },
    { id: "new", label: "New Purchase Entry", icon: Plus },
    { id: "inspect", label: "3-Point Inspection", icon: ClipboardCheck },
    { id: "transit", label: "Transit Loss & Debit Notes", icon: AlertTriangle },
    { id: "suppliers", label: "Suppliers", icon: Users },
  ];

  const STATS = [
    { icon: Fuel, label: "Total Purchases This Month", value: "₨ 24,50,000", color: "bg-blue-600" },
    { icon: Package, label: "Deliveries", value: "8", color: "bg-green-600" },
    { icon: ClipboardCheck, label: "Pending Inspection", value: "1", color: "bg-amber-500" },
    { icon: AlertTriangle, label: "Transit Loss Debit Notes", value: "2", color: "bg-red-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Fuel Purchases &amp; Decantation</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage fuel deliveries, tanker inspections, and inventory posting
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {STATS.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm mb-5">
        <div className="flex overflow-x-auto">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200"
                }`}
              >
                <Icon size={15} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "list" && <PurchasesList />}
      {activeTab === "new" && <NewPurchaseEntry />}
      {activeTab === "inspect" && <ThreePointInspection />}
      {activeTab === "transit" && <TransitLossTab />}
      {activeTab === "suppliers" && <SuppliersTab />}
    </div>
  );
}
