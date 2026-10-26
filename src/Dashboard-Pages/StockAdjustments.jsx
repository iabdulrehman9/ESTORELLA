import React, { useState } from "react";
import { Sliders, AlertTriangle, CheckCircle2, FileText, ArrowRight } from "lucide-react";

export default function StockAdjustments() {
  const [tanks] = useState([
    { id: "UST-01", name: "UST-01 (PMG Petrol)", fuel: "PMG_PETROL", bookLiters: 11600.0, avco: 265.0 },
    { id: "UST-02", name: "UST-02 (HSD Diesel)", fuel: "HSD_DIESEL", bookLiters: 7580.0, avco: 272.0 }
  ]);

  const [adjustments, setAdjustments] = useState([
    {
      id: "ADJ-001",
      date: "2026-10-25",
      tankId: "UST-02",
      type: "SHORTAGE",
      liters: 25.0,
      reason: "Calibrated physical dip variance after seasonal temperature swing",
      approvedBy: "Ali Hassan (Owner)",
      status: "APPROVED",
      journal: "VCH-8012"
    }
  ]);

  const [formData, setFormData] = useState({
    tankId: "UST-01",
    type: "EVAPORATION",
    liters: "",
    reason: "",
    document: ""
  });

  const selectedTank = tanks.find((t) => t.id === formData.tankId) || tanks[0];
  const adjLiters = Number(formData.liters || 0);
  const financialImpact = adjLiters * selectedTank.avco;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!adjLiters || !formData.reason) return;

    const newAdj = {
      id: `ADJ-00${adjustments.length + 1}`,
      date: new Date().toISOString().slice(0, 10),
      tankId: formData.tankId,
      type: formData.type,
      liters: adjLiters,
      reason: formData.reason,
      approvedBy: "Pending Owner Sign-Off",
      status: "PENDING_APPROVAL",
      journal: "Pending"
    };

    setAdjustments([newAdj, ...adjustments]);
    setFormData({ tankId: "UST-01", type: "EVAPORATION", liters: "", reason: "", document: "" });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="p-2 bg-amber-500/10 text-amber-600 rounded-lg">
          <Sliders size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Wet Stock Adjustments & Loss Controls</h1>
          <p className="text-sm text-gray-500">Module 05.7 — Authorized stock write-offs, evaporation & physical calibration journals</p>
        </div>
      </div>

      {/* Zero Trust Warning Banner */}
      <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs">
        <AlertTriangle size={18} className="shrink-0 mt-0.5 text-amber-600" />
        <div className="space-y-1">
          <p className="font-bold">BR-07: Stock Discrepancy Integrity Rule</p>
          <p className="leading-relaxed">
            Stock adjustments must <strong>never</strong> be used to arbitrarily disguise uninvestigated meter discrepancies or pilferage.
            Every adjustment automatically generates a permanent double-entry GL journal entry (Dr: 5030 Inventory Shortage Expense / Cr: 1050/1060 Fuel Inventory)
            and requires Station Owner authorization.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Adjustment Form */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <h2 className="font-bold text-sm text-gray-900 border-b pb-2">Propose Stock Adjustment</h2>
          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div>
              <label className="text-gray-700 font-semibold block mb-1">Target Tank</label>
              <select
                value={formData.tankId}
                onChange={(e) => setFormData({ ...formData, tankId: e.target.value })}
                className="w-full border rounded-xl px-3 py-2 text-xs bg-gray-50"
              >
                {tanks.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} (Current: {t.bookLiters} L)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-gray-700 font-semibold block mb-1">Adjustment Classification</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full border rounded-xl px-3 py-2 text-xs bg-white"
              >
                <option value="EVAPORATION">Normal Evaporation Loss</option>
                <option value="SHORTAGE">Physical Count Shortage</option>
                <option value="EXCESS">Physical Count Excess</option>
                <option value="MEASUREMENT_CORRECTION">Calibration Correction</option>
              </select>
            </div>

            <div>
              <label className="text-gray-700 font-semibold block mb-1">Adjustment Volume (Liters)</label>
              <input
                type="number"
                step="0.01"
                placeholder="e.g. 15.50"
                value={formData.liters}
                onChange={(e) => setFormData({ ...formData, liters: e.target.value })}
                className="w-full border rounded-xl px-3 py-2 text-xs"
                required
              />
            </div>

            {/* Impact Calculation */}
            <div className="p-3 bg-gray-50 rounded-xl border text-[11px] space-y-1">
              <div className="flex justify-between text-gray-500">
                <span>Perpetual AVCO Cost:</span>
                <span className="font-mono font-semibold">₨ {selectedTank.avco.toFixed(2)}/L</span>
              </div>
              <div className="flex justify-between font-bold text-gray-800 pt-1 border-t">
                <span>GL Financial Impact:</span>
                <span className="text-rose-600 font-mono">₨ {financialImpact.toLocaleString()}</span>
              </div>
            </div>

            <div>
              <label className="text-gray-700 font-semibold block mb-1">Audit Justification & Cause</label>
              <textarea
                rows="3"
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                placeholder="Document strapping table variation, water drain loss or temperature delta..."
                className="w-full border rounded-xl px-3 py-2 text-xs"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-sm transition"
            >
              Submit for Approval
            </button>
          </form>
        </div>

        {/* History Register */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b bg-gray-50/50">
            <h3 className="text-sm font-semibold text-gray-800">Approved & Pending Stock Adjustment Log</h3>
          </div>
          <table className="w-full text-left text-xs text-gray-600">
            <thead className="bg-gray-50 uppercase text-gray-500 font-semibold border-b">
              <tr>
                <th className="p-3">Ref ID</th>
                <th className="p-3">Date</th>
                <th className="p-3">Tank</th>
                <th className="p-3">Type</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Status</th>
                <th className="p-3">Journal Ref</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {adjustments.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50/50">
                  <td className="p-3 font-semibold text-gray-900">{a.id}</td>
                  <td className="p-3 text-gray-500">{a.date}</td>
                  <td className="p-3 font-medium text-gray-800">{a.tankId}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                      {a.type}
                    </span>
                  </td>
                  <td className="p-3 font-semibold text-rose-600">-{a.liters} L</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        a.status === "APPROVED" ? "bg-emerald-100 text-emerald-700" : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      {a.status}
                    </span>
                  </td>
                  <td className="p-3 font-mono text-gray-500">{a.journal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
