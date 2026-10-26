import React, { useState } from "react";
import { Settings as SettingsIcon, Shield, Users, Database, Bell, Lock, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("rbac");

  // User list
  const users = [
    { id: 1, name: "Ali Hassan", email: "owner@fuelerp.pk", role: "Owner", status: "ACTIVE", lastLogin: "2026-10-26 08:30" },
    { id: 2, name: "Ahmad Raza", email: "manager@fuelerp.pk", role: "Manager", status: "ACTIVE", lastLogin: "2026-10-26 07:45" },
    { id: 3, name: "Sara Khan", email: "accounts@fuelerp.pk", role: "Accountant", status: "ACTIVE", lastLogin: "2026-10-25 17:10" },
    { id: 4, name: "Tariq Mehmood", email: "cashier1@fuelerp.pk", role: "Cashier", status: "ACTIVE", lastLogin: "2026-10-26 06:00" },
    { id: 5, name: "Imran Nazir", email: "operator@fuelerp.pk", role: "Pump Operator", status: "ACTIVE", lastLogin: "2026-10-26 05:55" }
  ];

  // RBAC permissions matrix according to SRS 14.1
  const permissions = [
    { perm: "View executive dashboard", owner: true, mgr: true, acct: true, cash: true, pump: true },
    { perm: "Change retail fuel rates", owner: true, mgr: "with_approval", acct: false, cash: false, pump: false },
    { perm: "Approve scheduled rate change", owner: true, mgr: true, acct: false, cash: false, pump: false },
    { perm: "Open / Close shift operations", owner: true, mgr: true, acct: false, cash: true, pump: false },
    { perm: "Enter nozzle totalizer readings", owner: true, mgr: true, acct: false, cash: true, pump: true },
    { perm: "Enter physical tank dips", owner: true, mgr: true, acct: false, cash: false, pump: true },
    { perm: "Post OMC purchase & decantation", owner: true, mgr: true, acct: true, cash: false, pump: false },
    { perm: "Post retail sales & print chits", owner: true, mgr: true, acct: false, cash: true, pump: false },
    { perm: "Approve expenses > ₨ 25,000", owner: "otp_only", mgr: false, acct: false, cash: false, pump: false },
    { perm: "View full GL & double-entry financial statements", owner: true, mgr: true, acct: true, cash: false, pump: false },
    { perm: "Cryptographically lock & close business day (DSR)", owner: true, mgr: true, acct: false, cash: false, pump: false },
    { perm: "Reopen locked historical period", owner: "owner_only", mgr: false, acct: false, cash: false, pump: false }
  ];

  // Immutable Audit Log
  const auditLogs = [
    { id: 8901, time: "2026-10-26 08:30:12", user: "Ali Hassan", role: "Owner", action: "RATE_CHANGE", target: "fuel_rates", idTarget: 44, ip: "192.168.1.101" },
    { id: 8900, time: "2026-10-26 06:12:05", user: "Tariq Mehmood", role: "Cashier", action: "SHIFT_LOCK", target: "shifts", idTarget: 122, ip: "192.168.1.105" },
    { id: 8899, time: "2026-10-25 22:45:00", user: "Ali Hassan", role: "Owner", action: "DSR_SEAL", target: "dsr_records", idTarget: 89, ip: "192.168.1.101" }
  ];

  const renderBadge = (val) => {
    if (val === true) return <CheckCircle2 size={16} className="text-emerald-600 mx-auto" />;
    if (val === false) return <XCircle size={16} className="text-gray-300 mx-auto" />;
    if (val === "with_approval") return <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-semibold">With Approval</span>;
    if (val === "otp_only") return <span className="text-[10px] bg-purple-100 text-purple-800 px-1.5 py-0.5 rounded font-semibold">Owner OTP</span>;
    if (val === "owner_only") return <span className="text-[10px] bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded font-semibold">Owner Only</span>;
    return null;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="p-2 bg-slate-800 text-white rounded-lg">
          <SettingsIcon size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">System Configuration & Security Audit</h1>
          <p className="text-sm text-gray-500">Module 14 — RBAC Matrix, Immutable Audit Logs, Zero-Trust Fraud Rules & System Parameters</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab("rbac")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition ${
            activeTab === "rbac" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          RBAC Matrix & Users
        </button>
        <button
          onClick={() => setActiveTab("audit")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition ${
            activeTab === "audit" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Immutable Audit Log (BR-24)
        </button>
        <button
          onClick={() => setActiveTab("params")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition ${
            activeTab === "params" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Station Thresholds & Fraud Limits
        </button>
      </div>

      {/* RBAC Tab */}
      {activeTab === "rbac" && (
        <div className="space-y-6">
          {/* User List */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-4 border-b bg-gray-50/50 flex justify-between items-center">
              <h3 className="text-sm font-semibold text-gray-800">Station Users & Assigned Roles</h3>
              <button className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg font-medium">
                + Add User
              </button>
            </div>
            <table className="w-full text-left text-xs text-gray-600">
              <thead className="bg-gray-50 uppercase text-gray-500 font-semibold border-b">
                <tr>
                  <th className="p-3">User Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Assigned Role</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50/60">
                    <td className="p-3 font-semibold text-gray-900">{u.name}</td>
                    <td className="p-3">{u.email}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-gray-100 text-gray-800">
                        {u.role}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700">
                        {u.status}
                      </span>
                    </td>
                    <td className="p-3 text-gray-400">{u.lastLogin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Permissions Matrix */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-4 border-b bg-gray-50/50">
              <h3 className="text-sm font-semibold text-gray-800">Role-Based Access Control (RBAC) Enforcement Table</h3>
              <p className="text-xs text-gray-500 mt-0.5">SRS 14.1 Zero-Trust permission hierarchy</p>
            </div>
            <table className="w-full text-left text-xs text-gray-600">
              <thead className="bg-gray-50 uppercase text-gray-500 font-semibold border-b text-center">
                <tr>
                  <th className="p-3 text-left">Operational Action</th>
                  <th className="p-3">Owner</th>
                  <th className="p-3">Manager</th>
                  <th className="p-3">Accountant</th>
                  <th className="p-3">Cashier</th>
                  <th className="p-3">Pump Operator</th>
                </tr>
              </thead>
              <tbody className="divide-y text-center">
                {permissions.map((p, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/50">
                    <td className="p-3 text-left font-medium text-gray-800">{p.perm}</td>
                    <td className="p-3">{renderBadge(p.owner)}</td>
                    <td className="p-3">{renderBadge(p.mgr)}</td>
                    <td className="p-3">{renderBadge(p.acct)}</td>
                    <td className="p-3">{renderBadge(p.cash)}</td>
                    <td className="p-3">{renderBadge(p.pump)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Audit Log Tab */}
      {activeTab === "audit" && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden space-y-4 p-4">
          <div className="flex items-start gap-3 p-3.5 bg-blue-50 rounded-xl border border-blue-200 text-blue-900 text-xs">
            <Shield size={20} className="shrink-0 text-blue-700 mt-0.5" />
            <div>
              <p className="font-bold">BR-24: Append-Only Immutable Security Journal</p>
              <p className="text-gray-600 mt-0.5">
                The `audit_log` table allows INSERT-only actions. All UPDATE or DELETE operations are hard-blocked by MySQL triggers.
              </p>
            </div>
          </div>

          <table className="w-full text-left text-xs text-gray-600">
            <thead className="bg-gray-50 uppercase text-gray-500 font-semibold border-b">
              <tr>
                <th className="p-3">Log #</th>
                <th className="p-3">Timestamp</th>
                <th className="p-3">User</th>
                <th className="p-3">Role</th>
                <th className="p-3">Event Action</th>
                <th className="p-3">Entity Affected</th>
                <th className="p-3">Client IP</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50/50 font-mono text-[11px]">
                  <td className="p-3 font-semibold text-gray-900">#{log.id}</td>
                  <td className="p-3 text-gray-500">{log.time}</td>
                  <td className="p-3 font-medium text-gray-800">{log.user}</td>
                  <td className="p-3 text-gray-600">{log.role}</td>
                  <td className="p-3 font-bold text-indigo-700">{log.action}</td>
                  <td className="p-3 text-gray-600">
                    {log.target} [id: {log.idTarget}]
                  </td>
                  <td className="p-3 text-gray-400">{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Fraud Params Tab */}
      {activeTab === "params" && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-semibold text-gray-800">Operational Fraud Rules & Limits</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 border rounded-xl space-y-1">
              <span className="font-bold text-gray-800">Water Paste Limit (Decantation)</span>
              <p className="text-gray-500">Tanker unloading is strictly aborted if water test exceeds <strong>25 mm</strong>.</p>
            </div>
            <div className="p-4 border rounded-xl space-y-1">
              <span className="font-bold text-gray-800">Transit Loss Debit Note Threshold</span>
              <p className="text-gray-500">Debit note issued automatically if transit loss exceeds <strong>0.20%</strong> of Bilty volume.</p>
            </div>
            <div className="p-4 border rounded-xl space-y-1">
              <span className="font-bold text-gray-800">Stock Variance Alert Threshold</span>
              <p className="text-gray-500">Variance below <strong>-0.25%</strong> sends instant alert to station owner and flags day-close.</p>
            </div>
            <div className="p-4 border rounded-xl space-y-1">
              <span className="font-bold text-gray-800">Generator Pilferage Variance</span>
              <p className="text-gray-500">Hourly consumption variance exceeding <strong>10%</strong> over rated curve triggers owner SMS.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
