import React, { useState } from "react";
import { Zap, AlertTriangle, Clock, CheckCircle2, Fuel, Plus, FileSpreadsheet } from "lucide-react";

export default function GeneratorAudit() {
  const [activeTab, setActiveTab] = useState("runs");
  const [showAddModal, setShowAddModal] = useState(false);

  // Sample Generator status
  const generators = [
    {
      id: "GEN-01",
      label: "Main 50 KVA Perkins",
      fuelType: "HSD_DIESEL",
      ratedLph: 8.5,
      sourceTank: "UST-02 (Diesel)",
      hourMeter: 1248.5,
      status: "STANDBY",
      lastRun: "Yesterday, 2.5 hrs"
    },
    {
      id: "GEN-02",
      label: "Backup 25 KVA Honda",
      fuelType: "HSD_DIESEL",
      ratedLph: 4.2,
      sourceTank: "UST-02 (Diesel)",
      hourMeter: 482.0,
      status: "STANDBY",
      lastRun: "3 days ago, 1.0 hr"
    }
  ];

  // Run logs
  const [runLogs, setRunLogs] = useState([
    {
      id: "RUN-104",
      genId: "GEN-01",
      outageStart: "2026-10-25 18:30",
      restoredAt: "2026-10-25 21:00",
      startHours: 1246.0,
      stopHours: 1248.5,
      elapsedHours: 2.5,
      dispensedLiters: 21.25,
      expectedLiters: 21.25,
      varianceL: 0.0,
      variancePct: 0.0,
      alert: false,
      reason: "Normal WAPDA load shedding",
      recordedBy: "Imran (Supervisor)"
    },
    {
      id: "RUN-103",
      genId: "GEN-01",
      outageStart: "2026-10-24 14:00",
      restoredAt: "2026-10-24 17:00",
      startHours: 1243.0,
      stopHours: 1246.0,
      elapsedHours: 3.0,
      dispensedLiters: 31.0,
      expectedLiters: 25.5,
      varianceL: 5.5,
      variancePct: 21.57,
      alert: true,
      reason: "High electrical load + suspected fuel calibration leak",
      recordedBy: "Kamran (Shift A)"
    }
  ]);

  // Form state
  const [formData, setFormData] = useState({
    genId: "GEN-01",
    outageStart: "",
    restoredAt: "",
    startHours: 1248.5,
    stopHours: 1251.0,
    dispensedLiters: 21.25,
    reason: ""
  });

  const selectedGen = generators.find((g) => g.id === formData.genId) || generators[0];
  const elapsed = Math.max(0, Number(formData.stopHours || 0) - Number(formData.startHours || 0));
  const expected = elapsed * selectedGen.ratedLph;
  const varianceL = Number(formData.dispensedLiters || 0) - expected;
  const variancePct = expected > 0 ? (varianceL / expected) * 100 : 0;
  const isHighVariance = variancePct > 10;

  const handleAddRun = (e) => {
    e.preventDefault();
    const newEntry = {
      id: `RUN-${100 + runLogs.length + 1}`,
      genId: formData.genId,
      outageStart: formData.outageStart || new Date().toISOString().replace("T", " ").slice(0, 16),
      restoredAt: formData.restoredAt || new Date().toISOString().replace("T", " ").slice(0, 16),
      startHours: Number(formData.startHours),
      stopHours: Number(formData.stopHours),
      elapsedHours: elapsed,
      dispensedLiters: Number(formData.dispensedLiters),
      expectedLiters: Number(expected.toFixed(2)),
      varianceL: Number(varianceL.toFixed(2)),
      variancePct: Number(variancePct.toFixed(2)),
      alert: isHighVariance,
      reason: formData.reason || "Scheduled power backup",
      recordedBy: "Ali Hassan (Owner)"
    };

    setRunLogs([newEntry, ...runLogs]);
    setShowAddModal(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-amber-500/10 text-amber-600 rounded-lg">
              <Zap size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Generator & Power Outage Auditor</h1>
              <p className="text-sm text-gray-500">Module 11 — Audit diesel consumption vs runtime & detect pilferage</p>
            </div>
          </div>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-medium shadow-sm transition"
        >
          <Plus size={18} />
          Record Generator Run
        </button>
      </div>

      {/* Generator Master Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {generators.map((gen) => (
          <div key={gen.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-semibold uppercase px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full">
                  {gen.id}
                </span>
                <h3 className="text-lg font-bold text-gray-900 mt-2">{gen.label}</h3>
                <p className="text-xs text-gray-500">Source: {gen.sourceTank}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                {gen.status}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-gray-100 text-center">
              <div>
                <span className="text-xs text-gray-400 block">Rated Burn</span>
                <span className="text-sm font-bold text-gray-800">{gen.ratedLph} L/hr</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 block">Hour Meter</span>
                <span className="text-sm font-bold text-gray-800">{gen.hourMeter} hrs</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 block">Last Activity</span>
                <span className="text-xs font-semibold text-gray-600">{gen.lastRun}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab("runs")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition ${
            activeTab === "runs" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Run & Audit Logs
        </button>
        <button
          onClick={() => setActiveTab("variance")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition ${
            activeTab === "variance" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Pilferage & Variance Rules (BR-20)
        </button>
      </div>

      {/* Tab: Runs */}
      {activeTab === "runs" && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h2 className="font-semibold text-gray-800 text-sm">WAPDA Outage & Generator Consumption Register</h2>
            <span className="text-xs text-gray-500">Auto-calculated using manufacturer fuel curves</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Log ID</th>
                  <th className="px-4 py-3">Generator</th>
                  <th className="px-4 py-3">Outage Period</th>
                  <th className="px-4 py-3">Runtime</th>
                  <th className="px-4 py-3">Dispensed (L)</th>
                  <th className="px-4 py-3">Expected (L)</th>
                  <th className="px-4 py-3">Variance</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Supervisor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {runLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50/80 transition">
                    <td className="px-4 py-3 font-semibold text-gray-900">{log.id}</td>
                    <td className="px-4 py-3 font-medium text-gray-700">{log.genId}</td>
                    <td className="px-4 py-3 text-xs text-gray-500">
                      <div>{log.outageStart}</div>
                      <div>{log.restoredAt}</div>
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-800">{log.elapsedHours} hrs</td>
                    <td className="px-4 py-3 font-semibold text-blue-700">{log.dispensedLiters} L</td>
                    <td className="px-4 py-3 text-gray-600">{log.expectedLiters} L</td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded ${
                          log.variancePct > 10
                            ? "bg-red-100 text-red-700"
                            : log.variancePct > 0
                            ? "bg-amber-100 text-amber-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {log.varianceL > 0 ? `+${log.varianceL} L` : `${log.varianceL} L`} ({log.variancePct}%)
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {log.alert ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
                          <AlertTriangle size={12} /> BR-20 Alert
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          <CheckCircle2 size={12} /> Normal
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500">{log.recordedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Variance Info */}
      {activeTab === "variance" && (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-200 text-amber-800">
            <AlertTriangle className="mt-0.5 shrink-0" size={20} />
            <div>
              <h4 className="font-semibold text-sm">BR-20: Anti-Theft & Pilferage Control Threshold</h4>
              <p className="text-xs mt-1 leading-relaxed">
                If the fuel variance exceeds <strong>10%</strong> over rated capacity (Dispensed L vs Hours Run × Rated L/hr),
                the system triggers an instant SMS/WhatsApp alert to the station owner and locks shift closure until a manager override
                and documented cause is recorded.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 border rounded-xl bg-gray-50">
              <span className="text-xs text-gray-500 uppercase font-semibold">Formula</span>
              <p className="font-mono text-sm mt-1 font-semibold text-gray-800">Expected L = Runtime × Rated L/hr</p>
            </div>
            <div className="p-4 border rounded-xl bg-gray-50">
              <span className="text-xs text-gray-500 uppercase font-semibold">Variance %</span>
              <p className="font-mono text-sm mt-1 font-semibold text-gray-800">(Dispensed − Expected) ÷ Expected × 100</p>
            </div>
            <div className="p-4 border rounded-xl bg-gray-50">
              <span className="text-xs text-gray-500 uppercase font-semibold">Accounting Entry</span>
              <p className="font-mono text-sm mt-1 font-semibold text-gray-800">Dr: 6030 Gen Fuel | Cr: 1060 HSD Stock</p>
            </div>
          </div>
        </div>
      )}

      {/* Add Run Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl border border-gray-100 p-6 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="text-lg font-bold text-gray-900">Record Generator Outage & Fuel Log</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600 text-xl font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleAddRun} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Select Generator</label>
                  <select
                    value={formData.genId}
                    onChange={(e) => setFormData({ ...formData, genId: e.target.value })}
                    className="w-full border rounded-xl px-3 py-2 text-sm bg-gray-50"
                  >
                    {generators.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.id} — {g.label} ({g.ratedLph} L/h)
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Source Tank</label>
                  <input
                    type="text"
                    disabled
                    value={selectedGen.sourceTank}
                    className="w-full border rounded-xl px-3 py-2 text-sm bg-gray-100 text-gray-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Start Hour Meter</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.startHours}
                    onChange={(e) => setFormData({ ...formData, startHours: e.target.value })}
                    className="w-full border rounded-xl px-3 py-2 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Stop Hour Meter</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.stopHours}
                    onChange={(e) => setFormData({ ...formData, stopHours: e.target.value })}
                    className="w-full border rounded-xl px-3 py-2 text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Actual Fuel Dispensed (L)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.dispensedLiters}
                    onChange={(e) => setFormData({ ...formData, dispensedLiters: e.target.value })}
                    className="w-full border rounded-xl px-3 py-2 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Expected Fuel (L)</label>
                  <input
                    type="text"
                    disabled
                    value={`${expected.toFixed(2)} L (${elapsed.toFixed(1)} hrs @ ${selectedGen.ratedLph} L/h)`}
                    className="w-full border rounded-xl px-3 py-2 text-sm bg-gray-100 text-gray-600 font-semibold"
                  />
                </div>
              </div>

              {/* Dynamic Variance Box */}
              <div
                className={`p-3.5 rounded-xl border text-xs flex justify-between items-center ${
                  isHighVariance ? "bg-red-50 border-red-200 text-red-800" : "bg-emerald-50 border-emerald-200 text-emerald-800"
                }`}
              >
                <div>
                  <span className="font-bold">Calculated Variance: </span>
                  <span>{varianceL > 0 ? `+${varianceL.toFixed(2)}` : varianceL.toFixed(2)} L ({variancePct.toFixed(1)}%)</span>
                </div>
                {isHighVariance && <span className="font-bold uppercase tracking-wider text-[11px] bg-red-200 text-red-900 px-2 py-0.5 rounded">Alert > 10%</span>}
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Explanation / Notes</label>
                <textarea
                  rows="2"
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  placeholder="Document load variations, maintenance checks or reasons..."
                  className="w-full border rounded-xl px-3 py-2 text-sm"
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-sm transition"
                >
                  Confirm & Post Journal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
