import React, { useState } from "react";
import { BarChart3, Download, FileText, Calendar, Filter, Printer, CheckCircle } from "lucide-react";

export default function Reports() {
  const [selectedCategory, setSelectedCategory] = useState("daily");
  const [selectedReport, setSelectedReport] = useState("DSR_SUMMARY");
  const [dateRange, setDateRange] = useState("2026-10-26");

  const categories = [
    {
      id: "daily",
      name: "Daily Operations",
      reports: [
        { id: "DSR_SUMMARY", name: "Daily Sales Report (DSR)", desc: "Consolidated station day-end performance & reconciliation" },
        { id: "SHIFT_RECON", name: "Shift-wise Sales & Cashier Variance", desc: "Nozzle readings and attendant shortage recovery" },
        { id: "NOZZLE_TOTALIZERS", name: "Nozzle-wise Litres & Counter Rollovers", desc: "Electric vs Mechanical meter variance audit" }
      ]
    },
    {
      id: "purchase",
      name: "Purchases & OMC Bilty",
      reports: [
        { id: "PURCHASE_REGISTER", name: "Purchase Invoice & Decantation Register", desc: "OMC bills, landed costs and water paste inspection" },
        { id: "TRANSIT_LOSS", name: "Tanker Transit Loss & Debit Notes (>0.20%)", desc: "Bilty volume vs dip volume audit" }
      ]
    },
    {
      id: "inventory",
      name: "Wet Stock & Tanks",
      reports: [
        { id: "STOCK_LEDGER", name: "Tank-wise Stock Ledger & AVCO Costing", desc: "Opening, additions, dispensed, and closing stock valuation" },
        { id: "DIP_VARIANCE", name: "Physical Dip vs Book Variance History", desc: "Temperature-corrected VCF 54B reconciliation" }
      ]
    },
    {
      id: "financial",
      name: "Financial & GL",
      reports: [
        { id: "TRIAL_BALANCE", name: "Double-Entry Trial Balance", desc: "Verification of Dr = Cr across all 1000-6999 ledger codes" },
        { id: "PROFIT_LOSS", name: "Profit & Loss (Realized vs Potential)", desc: "Net sales minus perpetual AVCO COGS minus overheads" },
        { id: "ROZNAMCHA", name: "Roznamcha (3-Vault Daily Cash Register)", desc: "Forecourt Float, Station Safe, and Bank Transit" }
      ]
    },
    {
      id: "customer",
      name: "Customer & Fleet Udhar",
      reports: [
        { id: "AR_AGING", name: "Accounts Receivable Aging (30/60/90+ Days)", desc: "Credit limit compliance and overdue chits" },
        { id: "FLEET_CONSUMPTION", name: "Fleet Vehicle Mileage & Indent Audit", desc: "Km/L efficiency and driver indent chits" }
      ]
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-500/10 text-indigo-600 rounded-lg">
              <BarChart3 size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">ERP Reporting & Financial Exports</h1>
              <p className="text-sm text-gray-500">Module 13 — Station Audit, Ledger Schedules, DSR Statements & PDF/Excel Exports</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl text-xs font-semibold shadow-sm hover:bg-gray-50">
            <Printer size={15} /> Print
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-sm transition">
            <Download size={15} /> Export Excel
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold shadow-sm transition">
            <Download size={15} /> Export PDF
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Sidebar Category Selection */}
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Report Folders</h3>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setSelectedReport(cat.reports[0].id);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition flex items-center justify-between ${
                  selectedCategory === cat.id
                    ? "bg-indigo-50 text-indigo-700 font-semibold"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-xs text-gray-400 bg-white px-2 py-0.5 rounded-full border">
                  {cat.reports.length}
                </span>
              </button>
            ))}
          </div>

          {/* Date Range Filter Box */}
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Filter Scope</h3>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Business Date</label>
              <input
                type="date"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full border rounded-xl px-3 py-2 text-xs text-gray-700"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Station Branch</label>
              <select className="w-full border rounded-xl px-3 py-2 text-xs text-gray-700 bg-white">
                <option>Station #1 — Main GT Road Forecourt</option>
                <option>Station #2 — Bypass Terminal</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="lg:col-span-3 space-y-4">
          {/* Sub-report selector pills */}
          <div className="flex flex-wrap gap-2">
            {categories
              .find((c) => c.id === selectedCategory)
              ?.reports.map((rep) => (
                <button
                  key={rep.id}
                  onClick={() => setSelectedReport(rep.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition border ${
                    selectedReport === rep.id
                      ? "bg-gray-900 text-white border-gray-900 shadow-sm"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {rep.name}
                </button>
              ))}
          </div>

          {/* Report Viewer Surface */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
            <div className="border-b pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {
                    categories
                      .flatMap((c) => c.reports)
                      .find((r) => r.id === selectedReport)?.name
                  }
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Statement period: {dateRange} | Currency: PKR (₨) | PST Timezone (UTC+5)
                </p>
              </div>
              <span className="text-xs px-2.5 py-1 bg-blue-50 text-blue-700 font-semibold rounded-full self-start sm:self-center">
                System Verified
              </span>
            </div>

            {/* Mock Report Table based on selection */}
            {selectedReport === "DSR_SUMMARY" && (
              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-gray-50 p-3 rounded-xl border">
                    <span className="text-xs text-gray-400 block">Total Liters Sold</span>
                    <span className="text-base font-bold text-gray-900">1,940.00 L</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl border">
                    <span className="text-xs text-gray-400 block">Gross Revenue</span>
                    <span className="text-base font-bold text-blue-600">₨ 542,850.00</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl border">
                    <span className="text-xs text-gray-400 block">COGS (AVCO)</span>
                    <span className="text-base font-bold text-gray-700">₨ 496,200.00</span>
                  </div>
                </div>

                <table className="w-full text-left text-xs text-gray-600 border rounded-xl overflow-hidden">
                  <thead className="bg-gray-50 uppercase text-gray-500 font-semibold border-b">
                    <tr>
                      <th className="p-3">Fuel Grade</th>
                      <th className="p-3">Liters Sold</th>
                      <th className="p-3">Selling Rate</th>
                      <th className="p-3">Total Sales</th>
                      <th className="p-3">AVCO Cost/L</th>
                      <th className="p-3">COGS</th>
                      <th className="p-3 text-right">Gross Margin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="p-3 font-semibold text-gray-800">PMG Petrol</td>
                      <td className="p-3">1,120.00 L</td>
                      <td className="p-3">₨ 275.00</td>
                      <td className="p-3">₨ 308,000.00</td>
                      <td className="p-3">₨ 252.00</td>
                      <td className="p-3">₨ 282,240.00</td>
                      <td className="p-3 text-right font-bold text-emerald-600">₨ 25,760.00</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-gray-800">HSD Diesel</td>
                      <td className="p-3">820.00 L</td>
                      <td className="p-3">₨ 286.40</td>
                      <td className="p-3">₨ 234,848.00</td>
                      <td className="p-3">₨ 260.92</td>
                      <td className="p-3">₨ 213,954.40</td>
                      <td className="p-3 text-right font-bold text-emerald-600">₨ 20,893.60</td>
                    </tr>
                  </tbody>
                  <tfoot className="bg-gray-50 font-bold text-gray-900 border-t">
                    <tr>
                      <td className="p-3">Consolidated</td>
                      <td className="p-3">1,940.00 L</td>
                      <td className="p-3">—</td>
                      <td className="p-3">₨ 542,848.00</td>
                      <td className="p-3">—</td>
                      <td className="p-3">₨ 496,194.40</td>
                      <td className="p-3 text-right text-emerald-700">₨ 46,653.60</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}

            {selectedReport !== "DSR_SUMMARY" && (
              <div className="p-12 text-center text-gray-400 space-y-2">
                <FileText size={36} className="mx-auto text-gray-300" />
                <p className="text-sm font-medium text-gray-600">Report Ready for Generation</p>
                <p className="text-xs text-gray-400 max-w-sm mx-auto">
                  Click 'Export Excel' or 'Export PDF' above to compile this schedule across the selected date range.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
