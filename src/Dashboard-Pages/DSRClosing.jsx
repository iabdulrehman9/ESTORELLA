import React, { useState } from "react";
import { Lock, ShieldCheck, CheckSquare, Square, AlertOctagon, Key, FileText, CheckCircle2 } from "lucide-react";

export default function DSRClosing() {
  const [activeTab, setActiveTab] = useState("checklist");
  const [isLocked, setIsLocked] = useState(false);
  const [dsrHash, setDsrHash] = useState("e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855");

  // Daily Closing Checklist (10 system checks from SRS Module 12.1)
  const [checklist, setChecklist] = useState([
    { id: 1, text: "All shifts closed and nozzle readings recorded", completed: true },
    { id: 2, text: "All deliveries posted & inspected (water paste <= 25mm)", completed: true },
    { id: 3, text: "Tank dips entered for all active tanks (UST-01, UST-02)", completed: true },
    { id: 4, text: "Physical stock variances reviewed (threshold +/-0.25%)", completed: true },
    { id: 5, text: "Cash reconciliation complete (Forecourt vs Safe vs Bank)", completed: true },
    { id: 6, text: "All credit sales (Udhar) linked to validated customer & indent", completed: true },
    { id: 7, text: "Generator log entries complete & variances under 10%", completed: true },
    { id: 8, text: "No pending expense approvals > 24 hours old", completed: true },
    { id: 9, text: "All accounting journals balanced (Sum Debits = Sum Credits)", completed: true },
    { id: 10, text: "Owner OTP & final sign-off obtained", completed: false }
  ]);

  const toggleCheck = (id) => {
    if (isLocked) return;
    setChecklist(
      checklist.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const allComplete = checklist.every((c) => c.completed);

  const handleLockDsr = () => {
    if (!allComplete) return;
    // Simulate SHA-256 hash calculation over all fields
    const simulatedHash = "7a8f6d5392e21b7f09312c4998234ea68b0c9f13e51d98a587123efb982103cd";
    setDsrHash(simulatedHash);
    setIsLocked(true);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-500/10 text-purple-600 rounded-lg">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Daily Sales Report (DSR) & Cryptographic Locking</h1>
              <p className="text-sm text-gray-500">Module 12 — SHA-256 Tamper-Proof Daily Closing Audit & Balance Verification</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isLocked ? (
            <span className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl font-semibold text-sm">
              <Lock size={16} /> Day Cryptographically Locked
            </span>
          ) : (
            <button
              onClick={handleLockDsr}
              disabled={!allComplete}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition shadow-sm ${
                allComplete
                  ? "bg-purple-600 hover:bg-purple-700 text-white cursor-pointer"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              <Key size={16} /> Sign & Lock DSR
            </button>
          )}
        </div>
      </div>

      {/* DSR Metrics Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <span className="text-xs font-semibold text-gray-400 uppercase">Total Sales Revenue</span>
          <p className="text-xl font-bold text-gray-900 mt-1">₨ 542,850.00</p>
          <span className="text-[11px] text-emerald-600 font-medium">1,940 Litres Dispensed</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <span className="text-xs font-semibold text-gray-400 uppercase">AVCO COGS</span>
          <p className="text-xl font-bold text-gray-900 mt-1">₨ 496,200.00</p>
          <span className="text-[11px] text-gray-500">Weighted Average Cost</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <span className="text-xs font-semibold text-gray-400 uppercase">Realized Gross Margin</span>
          <p className="text-xl font-bold text-emerald-600 mt-1">₨ 46,650.00</p>
          <span className="text-[11px] text-emerald-700 font-semibold">8.59% Gross Margin</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <span className="text-xs font-semibold text-gray-400 uppercase">Cash & Bank Reconciled</span>
          <p className="text-xl font-bold text-blue-600 mt-1">₨ 410,250.00</p>
          <span className="text-[11px] text-gray-500">Udhar: ₨ 132,600.00</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab("checklist")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition ${
            activeTab === "checklist" ? "border-purple-600 text-purple-600" : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Day-Close Checklist (10 Requirements)
        </button>
        <button
          onClick={() => setActiveTab("security")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition ${
            activeTab === "security" ? "border-purple-600 text-purple-600" : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          SHA-256 Hash & Zero-Trust Audit
        </button>
      </div>

      {/* Checklist Content */}
      {activeTab === "checklist" && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-800 text-base">Mandatory Pre-Closing Validation Protocol</h2>
            <span className="text-xs font-semibold px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full">
              {checklist.filter((c) => c.completed).length} / {checklist.length} Completed
            </span>
          </div>

          <div className="space-y-2.5">
            {checklist.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className={`flex items-center gap-3 p-3.5 rounded-xl border transition cursor-pointer ${
                  item.completed
                    ? "bg-emerald-50/40 border-emerald-200 text-gray-800"
                    : "bg-gray-50 border-gray-200 text-gray-500 hover:bg-gray-100/60"
                }`}
              >
                {item.completed ? (
                  <CheckSquare className="text-emerald-600 shrink-0" size={20} />
                ) : (
                  <Square className="text-gray-400 shrink-0" size={20} />
                )}
                <span className={`text-sm font-medium ${item.completed ? "text-gray-800" : "text-gray-600"}`}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Security Tab */}
      {activeTab === "security" && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
          <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-xl border border-purple-200 text-purple-900">
            <ShieldCheck size={22} className="shrink-0 mt-0.5 text-purple-700" />
            <div className="text-xs space-y-1">
              <p className="font-bold text-sm">Zero-Tampering SHA-256 Seal (BR-21)</p>
              <p className="text-gray-700 leading-relaxed">
                The DSR generates a SHA-256 cryptographic digest of meter counters, nozzle totalizers, cash vault movements,
                customer debits, and GL journal lines. Any direct modification in the MySQL database invalidates this signature,
                instantly flagging a <strong>TAMPERED</strong> security exception on the Owner radar.
              </p>
            </div>
          </div>

          <div className="p-4 bg-gray-900 text-gray-100 rounded-xl font-mono text-xs space-y-2">
            <div className="flex justify-between items-center text-gray-400 text-[11px] pb-1 border-b border-gray-800">
              <span>SHA-256 AUDIT DIGEST</span>
              <span className={isLocked ? "text-emerald-400 font-bold" : "text-amber-400"}>
                {isLocked ? "SEALED & IMMUTABLE" : "DRAFT HASH"}
              </span>
            </div>
            <div className="break-all tracking-wider text-purple-300 font-semibold">{dsrHash}</div>
          </div>
        </div>
      )}
    </div>
  );
}
