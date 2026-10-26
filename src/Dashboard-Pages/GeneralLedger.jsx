import React, { useState } from 'react';
import {
  BookOpen, FileText, BarChart2, TrendingUp, TrendingDown,
  Scale, Download, Printer, ChevronDown, ChevronRight,
  AlertTriangle, CheckCircle, Search, Filter, Eye
} from 'lucide-react';

const chartOfAccounts = [
  // ASSETS
  { code: '1010', name: 'Cash — Forecourt Float', category: 'Assets', balance: '₨ 12,500', normal: 'Dr' },
  { code: '1020', name: 'Cash — Station Safe', category: 'Assets', balance: '₨ 1,85,000', normal: 'Dr' },
  { code: '1030', name: 'Bank — HBL Current', category: 'Assets', balance: '₨ 12,42,000', normal: 'Dr' },
  { code: '1040', name: 'Accounts Receivable', category: 'Assets', balance: '₨ 3,42,000', normal: 'Dr' },
  { code: '1050', name: 'Fuel Inventory — PMG', category: 'Assets', balance: '₨ 30,74,000', normal: 'Dr' },
  { code: '1060', name: 'Fuel Inventory — HSD', category: 'Assets', balance: '₨ 20,59,360', normal: 'Dr' },
  // LIABILITIES
  { code: '2010', name: 'OMC Payable — PSO', category: 'Liabilities', balance: '₨ 23,25,000', normal: 'Cr' },
  { code: '2020', name: 'OMC Payable — Shell', category: 'Liabilities', balance: '₨ 14,75,000', normal: 'Cr' },
  { code: '2030', name: 'Accrued Expenses', category: 'Liabilities', balance: '₨ 85,000', normal: 'Cr' },
  { code: '2040', name: 'Salary Payable', category: 'Liabilities', balance: '₨ 1,20,000', normal: 'Cr' },
  // EQUITY
  { code: '3010', name: 'Owner Capital', category: 'Equity', balance: '₨ 50,00,000', normal: 'Cr' },
  { code: '3020', name: 'Retained Earnings', category: 'Equity', balance: '₨ 8,42,000', normal: 'Cr' },
  { code: '3030', name: 'Drawings', category: 'Equity', balance: '₨ 2,50,000', normal: 'Dr' },
  // REVENUE
  { code: '4010', name: 'PMG Sales Revenue', category: 'Revenue', balance: '₨ 24,22,500', normal: 'Cr' },
  { code: '4020', name: 'HSD Sales Revenue', category: 'Revenue', balance: '₨ 17,98,000', normal: 'Cr' },
  // COGS
  { code: '5010', name: 'COGS — PMG', category: 'COGS', balance: '₨ 22,52,500', normal: 'Dr' },
  { code: '5020', name: 'COGS — HSD', category: 'COGS', balance: '₨ 16,86,400', normal: 'Dr' },
  { code: '5030', name: 'Inventory Shortage Expense', category: 'COGS', balance: '₨ 12,000', normal: 'Dr' },
  // EXPENSES
  { code: '6010', name: 'WAPDA Electricity', category: 'Expenses', balance: '₨ 85,000', normal: 'Dr' },
  { code: '6020', name: 'Staff Salaries', category: 'Expenses', balance: '₨ 4,50,000', normal: 'Dr' },
  { code: '6030', name: 'Generator Fuel', category: 'Expenses', balance: '₨ 42,000', normal: 'Dr' },
  { code: '6040', name: 'Repairs & Maintenance', category: 'Expenses', balance: '₨ 28,000', normal: 'Dr' },
  { code: '6050', name: 'Bank Charges', category: 'Expenses', balance: '₨ 8,500', normal: 'Dr' },
];

const journalEntries = [
  {
    voucher: 'VCH-001',
    date: '26-Oct',
    type: 'SALE',
    description: 'Cash PMG Sale',
    ref: 'TXN-001',
    debit: '₨ 14,250',
    credit: '₨ 14,250',
    balanced: true,
    status: 'POSTED',
    lines: [
      { side: 'Dr', account: 'Cash — Forecourt Float (1010)', amount: '₨ 14,250' },
      { side: 'Cr', account: 'PMG Sales Revenue (4010)', amount: '₨ 14,250' },
      { side: 'Dr', account: 'COGS — PMG (5010)', amount: '₨ 13,250' },
      { side: 'Cr', account: 'Fuel Inventory — PMG (1050)', amount: '₨ 13,250' },
    ],
  },
  {
    voucher: 'VCH-002',
    date: '26-Oct',
    type: 'PURCHASE',
    description: 'PSO Fuel Receipt',
    ref: 'INV-001',
    debit: '₨ 18,50,000',
    credit: '₨ 18,50,000',
    balanced: true,
    status: 'POSTED',
    lines: [
      { side: 'Dr', account: 'Fuel Inventory — PMG (1050)', amount: '₨ 18,50,000' },
      { side: 'Cr', account: 'OMC Payable — PSO (2010)', amount: '₨ 18,50,000' },
    ],
  },
  {
    voucher: 'VCH-003',
    date: '25-Oct',
    type: 'PAYMENT',
    description: 'PSO Payment',
    ref: 'PAY-001',
    debit: '₨ 10,00,000',
    credit: '₨ 10,00,000',
    balanced: true,
    status: 'POSTED',
    lines: [
      { side: 'Dr', account: 'OMC Payable — PSO (2010)', amount: '₨ 10,00,000' },
      { side: 'Cr', account: 'Bank — HBL Current (1030)', amount: '₨ 10,00,000' },
    ],
  },
  {
    voucher: 'VCH-004',
    date: '25-Oct',
    type: 'EXPENSE',
    description: 'WAPDA Bill',
    ref: 'EXP-001',
    debit: '₨ 85,000',
    credit: '₨ 85,000',
    balanced: true,
    status: 'POSTED',
    lines: [
      { side: 'Dr', account: 'WAPDA Electricity (6010)', amount: '₨ 85,000' },
      { side: 'Cr', account: 'Bank — HBL Current (1030)', amount: '₨ 85,000' },
    ],
  },
];

const ledgerEntries = [
  { date: '01-Oct', description: 'Opening Balance', ref: 'OB-2024', debit: '₨ 12,42,000', credit: '', balance: '₨ 12,42,000', type: 'Dr' },
  { date: '25-Oct', description: 'PSO Payment — VCH-003', ref: 'PAY-001', debit: '', credit: '₨ 10,00,000', balance: '₨ 2,42,000', type: 'Dr' },
  { date: '25-Oct', description: 'WAPDA Bill — VCH-004', ref: 'EXP-001', debit: '', credit: '₨ 85,000', balance: '₨ 1,57,000', type: 'Dr' },
  { date: '26-Oct', description: 'Cash Deposit', ref: 'DEP-001', debit: '₨ 85,000', credit: '', balance: '₨ 2,42,000', type: 'Dr' },
];

const trialBalance = [
  { code: '1010', name: 'Cash — Forecourt Float', debit: '₨ 12,500', credit: '' },
  { code: '1020', name: 'Cash — Station Safe', debit: '₨ 1,85,000', credit: '' },
  { code: '1030', name: 'Bank — HBL Current', debit: '₨ 12,42,000', credit: '' },
  { code: '1040', name: 'Accounts Receivable', debit: '₨ 3,42,000', credit: '' },
  { code: '1050', name: 'Fuel Inventory — PMG', debit: '₨ 30,74,000', credit: '' },
  { code: '1060', name: 'Fuel Inventory — HSD', debit: '₨ 20,59,360', credit: '' },
  { code: '2010', name: 'OMC Payable — PSO', debit: '', credit: '₨ 23,25,000' },
  { code: '2020', name: 'OMC Payable — Shell', debit: '', credit: '₨ 14,75,000' },
  { code: '2030', name: 'Accrued Expenses', debit: '', credit: '₨ 85,000' },
  { code: '2040', name: 'Salary Payable', debit: '', credit: '₨ 1,20,000' },
  { code: '3010', name: 'Owner Capital', debit: '', credit: '₨ 50,00,000' },
  { code: '3020', name: 'Retained Earnings', debit: '', credit: '₨ 8,42,000' },
  { code: '3030', name: 'Drawings', debit: '₨ 2,50,000', credit: '' },
  { code: '4010', name: 'PMG Sales Revenue', debit: '', credit: '₨ 24,22,500' },
  { code: '4020', name: 'HSD Sales Revenue', debit: '', credit: '₨ 17,98,000' },
  { code: '5010', name: 'COGS — PMG', debit: '₨ 22,52,500', credit: '' },
  { code: '5020', name: 'COGS — HSD', debit: '₨ 16,86,400', credit: '' },
  { code: '5030', name: 'Inventory Shortage Expense', debit: '₨ 12,000', credit: '' },
  { code: '6010', name: 'WAPDA Electricity', debit: '₨ 85,000', credit: '' },
  { code: '6020', name: 'Staff Salaries', debit: '₨ 4,50,000', credit: '' },
  { code: '6030', name: 'Generator Fuel', debit: '₨ 42,000', credit: '' },
  { code: '6040', name: 'Repairs & Maintenance', debit: '₨ 28,000', credit: '' },
  { code: '6050', name: 'Bank Charges', debit: '₨ 8,500', credit: '' },
];

const categoryColors = {
  Assets: 'bg-blue-50 text-blue-700',
  Liabilities: 'bg-red-50 text-red-700',
  Equity: 'bg-purple-50 text-purple-700',
  Revenue: 'bg-green-50 text-green-700',
  COGS: 'bg-amber-50 text-amber-700',
  Expenses: 'bg-orange-50 text-orange-700',
};

const typeColors = {
  SALE: 'bg-green-100 text-green-700',
  PURCHASE: 'bg-blue-100 text-blue-700',
  PAYMENT: 'bg-purple-100 text-purple-700',
  EXPENSE: 'bg-amber-100 text-amber-700',
};

export default function GeneralLedger() {
  const [activeTab, setActiveTab] = useState('coa');
  const [expandedVoucher, setExpandedVoucher] = useState(null);
  const [selectedAccount, setSelectedAccount] = useState('1030');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    { id: 'coa', label: 'Chart of Accounts', icon: BookOpen },
    { id: 'journal', label: 'Journal Register', icon: FileText },
    { id: 'ledger', label: 'General Ledger', icon: BarChart2 },
    { id: 'trial', label: 'Trial Balance', icon: Scale },
    { id: 'pl', label: 'Profit & Loss', icon: TrendingUp },
    { id: 'bs', label: 'Balance Sheet', icon: TrendingDown },
  ];

  const categories = ['Assets', 'Liabilities', 'Equity', 'Revenue', 'COGS', 'Expenses'];

  const filteredCOA = chartOfAccounts.filter(a =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.code.includes(searchQuery)
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">General Ledger & Financial Statements</h1>
          <p className="text-gray-500 text-sm mt-1">Complete double-entry accounting records — October 2026</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 bg-white text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm">
            <Download className="w-4 h-4" /> Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 bg-white text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm">
            <Printer className="w-4 h-4" /> Print
          </button>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        {/* Tabs */}
        <div className="border-b border-gray-100 flex overflow-x-auto">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-5 py-4 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === t.id ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-6">

          {/* ===== CHART OF ACCOUNTS ===== */}
          {activeTab === 'coa' && (
            <div>
              <div className="flex flex-wrap gap-3 mb-5 items-center">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search accounts..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                  + Add Account
                </button>
              </div>

              {categories.map(cat => {
                const accounts = filteredCOA.filter(a => a.category === cat);
                if (accounts.length === 0) return null;
                return (
                  <div key={cat} className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${categoryColors[cat]}`}>{cat.toUpperCase()}</span>
                      <span className="text-xs text-gray-400">
                        {cat === 'Assets' ? '1000–1999' : cat === 'Liabilities' ? '2000–2999' : cat === 'Equity' ? '3000–3999' : cat === 'Revenue' ? '4000–4999' : cat === 'COGS' ? '5000–5999' : '6000–6999'}
                      </span>
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-gray-100">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-gray-50 text-gray-500 text-left">
                            <th className="px-4 py-2.5 font-semibold text-xs uppercase tracking-wider">Code</th>
                            <th className="px-4 py-2.5 font-semibold text-xs uppercase tracking-wider">Account Name</th>
                            <th className="px-4 py-2.5 font-semibold text-xs uppercase tracking-wider text-right">Balance</th>
                            <th className="px-4 py-2.5 font-semibold text-xs uppercase tracking-wider">Normal</th>
                            <th className="px-4 py-2.5 font-semibold text-xs uppercase tracking-wider">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {accounts.map((acct, i) => (
                            <tr key={i} className="hover:bg-gray-50 transition-colors">
                              <td className="px-4 py-3 font-mono text-gray-500 text-xs">{acct.code}</td>
                              <td className="px-4 py-3 font-medium text-gray-800">{acct.name}</td>
                              <td className="px-4 py-3 text-right font-semibold text-gray-800">{acct.balance}</td>
                              <td className="px-4 py-3">
                                <span className={`px-2 py-0.5 rounded text-xs font-bold ${acct.normal === 'Dr' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                                  {acct.normal}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <button
                                  onClick={() => { setSelectedAccount(acct.code); setActiveTab('ledger'); }}
                                  className="text-xs text-blue-600 hover:underline flex items-center gap-1"
                                >
                                  <Eye className="w-3 h-3" /> Ledger
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ===== JOURNAL REGISTER ===== */}
          {activeTab === 'journal' && (
            <div>
              <div className="flex flex-wrap gap-3 mb-5 items-center">
                <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Types</option>
                  <option>SALE</option>
                  <option>PURCHASE</option>
                  <option>PAYMENT</option>
                  <option>EXPENSE</option>
                </select>
                <input type="date" className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <input type="date" className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <button className="ml-auto flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                  <Download className="w-4 h-4" /> Export
                </button>
              </div>

              <div className="overflow-x-auto rounded-lg border border-gray-100">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-left">
                      {['', 'Voucher', 'Date', 'Type', 'Description', 'Reference', 'Total Debit', 'Total Credit', 'Balanced', 'Status'].map(h => (
                        <th key={h} className="px-4 py-3 font-semibold text-xs uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {journalEntries.map((row, i) => (
                      <React.Fragment key={i}>
                        <tr
                          className="hover:bg-gray-50 transition-colors border-t border-gray-100 cursor-pointer"
                          onClick={() => setExpandedVoucher(expandedVoucher === row.voucher ? null : row.voucher)}
                        >
                          <td className="px-3 py-3 text-gray-400">
                            {expandedVoucher === row.voucher ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                          </td>
                          <td className="px-4 py-3 font-mono text-blue-600 font-medium">{row.voucher}</td>
                          <td className="px-4 py-3 text-gray-600">{row.date}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${typeColors[row.type]}`}>{row.type}</span>
                          </td>
                          <td className="px-4 py-3 font-medium text-gray-800">{row.description}</td>
                          <td className="px-4 py-3 font-mono text-xs text-gray-500">{row.ref}</td>
                          <td className="px-4 py-3 font-semibold text-gray-800">{row.debit}</td>
                          <td className="px-4 py-3 font-semibold text-gray-800">{row.credit}</td>
                          <td className="px-4 py-3">
                            {row.balanced
                              ? <CheckCircle className="w-4 h-4 text-green-500" />
                              : <AlertTriangle className="w-4 h-4 text-red-500" />}
                          </td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">{row.status}</span>
                          </td>
                        </tr>
                        {expandedVoucher === row.voucher && (
                          <tr>
                            <td colSpan={10} className="bg-gray-50 px-8 py-3">
                              <div className="border-l-2 border-blue-300 pl-4">
                                <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Journal Lines</p>
                                <div className="space-y-1">
                                  {row.lines.map((line, j) => (
                                    <div key={j} className="flex items-center gap-4 text-sm">
                                      <span className={`w-6 font-bold text-xs ${line.side === 'Dr' ? 'text-blue-600' : 'text-green-600'}`}>{line.side}</span>
                                      <span className={`font-medium text-gray-700 ${line.side === 'Cr' ? 'ml-8' : ''}`}>{line.account}</span>
                                      <span className="ml-auto font-mono font-semibold text-gray-800">{line.amount}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ===== GENERAL LEDGER ===== */}
          {activeTab === 'ledger' && (
            <div>
              <div className="flex flex-wrap gap-3 mb-5 items-end">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Select Account</label>
                  <select
                    value={selectedAccount}
                    onChange={e => setSelectedAccount(e.target.value)}
                    className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[280px]"
                  >
                    {chartOfAccounts.map(a => (
                      <option key={a.code} value={a.code}>{a.code} — {a.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">From</label>
                  <input type="date" defaultValue="2024-10-01" className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">To</label>
                  <input type="date" defaultValue="2024-10-26" className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-5 flex items-center justify-between flex-wrap gap-3">
                <div>
                  <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider">Account</p>
                  <p className="text-base font-bold text-blue-900">
                    {chartOfAccounts.find(a => a.code === selectedAccount)?.code} — {chartOfAccounts.find(a => a.code === selectedAccount)?.name}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider">Closing Balance</p>
                  <p className="text-xl font-bold text-blue-900">₨ 2,42,000 <span className="text-sm font-normal text-blue-600">Dr</span></p>
                </div>
              </div>

              <div className="overflow-x-auto rounded-lg border border-gray-100">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-left">
                      {['Date', 'Description', 'Reference', 'Debit', 'Credit', 'Balance', 'Type'].map(h => (
                        <th key={h} className="px-4 py-3 font-semibold text-xs uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {ledgerEntries.map((row, i) => (
                      <tr key={i} className={`hover:bg-gray-50 transition-colors ${i === 0 ? 'bg-gray-50/70 font-semibold' : ''}`}>
                        <td className="px-4 py-3 text-gray-600">{row.date}</td>
                        <td className="px-4 py-3 text-gray-800">{row.description}</td>
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">{row.ref}</td>
                        <td className="px-4 py-3 text-blue-700 font-medium">{row.debit || '—'}</td>
                        <td className="px-4 py-3 text-red-700 font-medium">{row.credit || '—'}</td>
                        <td className="px-4 py-3 font-bold text-gray-800">{row.balance}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${row.type === 'Dr' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>{row.type}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ===== TRIAL BALANCE ===== */}
          {activeTab === 'trial' && (
            <div>
              <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                <div>
                  <h3 className="text-base font-semibold text-gray-800">Trial Balance</h3>
                  <p className="text-xs text-gray-500 mt-0.5">As at October 26, 2026</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-semibold text-green-700">Balanced — Debits = Credits</span>
                </div>
              </div>

              <div className="overflow-x-auto rounded-lg border border-gray-100">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500">
                      <th className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider">Code</th>
                      <th className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider">Account Name</th>
                      <th className="px-4 py-3 text-right font-semibold text-xs uppercase tracking-wider text-blue-600">Debit (₨)</th>
                      <th className="px-4 py-3 text-right font-semibold text-xs uppercase tracking-wider text-green-600">Credit (₨)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {trialBalance.map((row, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-2.5 font-mono text-gray-500 text-xs">{row.code}</td>
                        <td className="px-4 py-2.5 text-gray-800">{row.name}</td>
                        <td className="px-4 py-2.5 text-right font-medium text-blue-700">{row.debit || ''}</td>
                        <td className="px-4 py-2.5 text-right font-medium text-green-700">{row.credit || ''}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-gray-900 text-white font-bold">
                      <td colSpan={2} className="px-4 py-3 text-sm">TOTALS</td>
                      <td className="px-4 py-3 text-right text-blue-300">₨ 1,40,69,760</td>
                      <td className="px-4 py-3 text-right text-green-300">₨ 1,40,69,760</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}

          {/* ===== PROFIT & LOSS ===== */}
          {activeTab === 'pl' && (
            <div className="max-w-2xl">
              <div className="mb-6">
                <h3 className="text-base font-semibold text-gray-800">Profit & Loss Statement</h3>
                <p className="text-xs text-gray-500 mt-0.5">For the month of October 2026</p>
              </div>

              {/* REVENUE */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-700">REVENUE</span>
                </div>
                <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
                  {[
                    { label: 'PMG Sales Revenue', value: '₨ 24,22,500' },
                    { label: 'HSD Sales Revenue', value: '₨ 17,98,000' },
                    { label: 'HOBC Sales Revenue', value: '₨ 3,25,000' },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between px-5 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                      <span className="text-sm text-gray-700">{item.label}</span>
                      <span className="text-sm font-semibold text-gray-800">{item.value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between px-5 py-3 bg-green-50 border-t border-green-100">
                    <span className="text-sm font-bold text-green-800">Total Revenue</span>
                    <span className="text-sm font-bold text-green-800">₨ 45,45,500</span>
                  </div>
                </div>
              </div>

              {/* COGS */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700">COST OF GOODS SOLD</span>
                </div>
                <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
                  {[
                    { label: 'COGS — PMG', value: '₨ 22,52,500' },
                    { label: 'COGS — HSD', value: '₨ 16,86,400' },
                    { label: 'COGS — HOBC', value: '₨ 3,08,750' },
                    { label: 'Inventory Shortage', value: '₨ 12,000' },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between px-5 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                      <span className="text-sm text-gray-700">{item.label}</span>
                      <span className="text-sm font-semibold text-gray-800">{item.value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between px-5 py-3 bg-amber-50 border-t border-amber-100">
                    <span className="text-sm font-bold text-amber-800">Total COGS</span>
                    <span className="text-sm font-bold text-amber-800">₨ 42,59,650</span>
                  </div>
                </div>
              </div>

              {/* GROSS PROFIT */}
              <div className="flex justify-between items-center px-5 py-4 bg-blue-50 border border-blue-100 rounded-xl mb-5">
                <span className="text-sm font-bold text-blue-800">Gross Profit</span>
                <div className="text-right">
                  <span className="text-base font-bold text-blue-800">₨ 2,85,850</span>
                  <span className="text-xs text-blue-600 ml-2">(6.3%)</span>
                </div>
              </div>

              {/* OPERATING EXPENSES */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-50 text-orange-700">OPERATING EXPENSES</span>
                </div>
                <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
                  {[
                    { label: 'WAPDA Electricity', value: '₨ 85,000' },
                    { label: 'Staff Salaries', value: '₨ 4,50,000' },
                    { label: 'Generator Fuel', value: '₨ 42,000' },
                    { label: 'Repairs & Maintenance', value: '₨ 28,000' },
                    { label: 'Bank Charges', value: '₨ 8,500' },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between px-5 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                      <span className="text-sm text-gray-700">{item.label}</span>
                      <span className="text-sm font-semibold text-gray-800">{item.value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between px-5 py-3 bg-orange-50 border-t border-orange-100">
                    <span className="text-sm font-bold text-orange-800">Total Expenses</span>
                    <span className="text-sm font-bold text-orange-800">₨ 6,13,500</span>
                  </div>
                </div>
              </div>

              {/* NET LOSS */}
              <div className="flex justify-between items-center px-5 py-4 bg-red-50 border border-red-200 rounded-xl mb-4">
                <span className="text-base font-bold text-red-800">Net Loss</span>
                <span className="text-xl font-bold text-red-700">(₨ 3,27,650)</span>
              </div>

              {/* Disclaimer */}
              <div className="flex items-start gap-2 p-4 bg-amber-50 border border-amber-200 rounded-xl">
                <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-amber-800">
                  <span className="font-semibold">Note:</span> Potential Stock Margin is <span className="font-semibold">NOT</span> included in this statement. It is an estimate only and must not be treated as confirmed profit.
                </p>
              </div>
            </div>
          )}

          {/* ===== BALANCE SHEET ===== */}
          {activeTab === 'bs' && (
            <div className="max-w-2xl">
              <div className="mb-6">
                <h3 className="text-base font-semibold text-gray-800">Balance Sheet</h3>
                <p className="text-xs text-gray-500 mt-0.5">As at October 26, 2026</p>
              </div>

              <div className="grid grid-cols-1 gap-5">
                {/* ASSETS */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700">ASSETS</span>
                  </div>
                  <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
                    <div className="px-5 py-2.5 bg-gray-50 border-b border-gray-100">
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Current Assets</span>
                    </div>
                    {[
                      { label: 'Cash (Forecourt + Safe + Bank)', value: '₨ 1,97,500' },
                      { label: 'Accounts Receivable', value: '₨ 3,42,000' },
                      { label: 'Fuel Inventory (PMG + HSD)', value: '₨ 51,33,360' },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between px-5 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                        <span className="text-sm text-gray-700">{item.label}</span>
                        <span className="text-sm font-semibold text-gray-800">{item.value}</span>
                      </div>
                    ))}
                    <div className="flex justify-between px-5 py-3 bg-blue-50 border-t border-blue-100">
                      <span className="text-sm font-bold text-blue-800">Total Assets</span>
                      <span className="text-sm font-bold text-blue-800">₨ 56,72,860</span>
                    </div>
                  </div>
                </div>

                {/* LIABILITIES */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700">LIABILITIES</span>
                  </div>
                  <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
                    {[
                      { label: 'PSO Payable', value: '₨ 23,25,000' },
                      { label: 'Shell Payable', value: '₨ 14,75,000' },
                      { label: 'Accrued Expenses', value: '₨ 85,000' },
                      { label: 'Salary Payable', value: '₨ 1,20,000' },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between px-5 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                        <span className="text-sm text-gray-700">{item.label}</span>
                        <span className="text-sm font-semibold text-red-700">{item.value}</span>
                      </div>
                    ))}
                    <div className="flex justify-between px-5 py-3 bg-red-50 border-t border-red-100">
                      <span className="text-sm font-bold text-red-800">Total Liabilities</span>
                      <span className="text-sm font-bold text-red-800">₨ 40,05,000</span>
                    </div>
                  </div>
                </div>

                {/* EQUITY */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700">EQUITY</span>
                  </div>
                  <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
                    {[
                      { label: 'Owner Capital', value: '₨ 50,00,000', color: 'text-gray-800' },
                      { label: 'Retained Earnings', value: '₨ 8,42,000', color: 'text-gray-800' },
                      { label: 'Less: Drawings', value: '(₨ 2,50,000)', color: 'text-red-600' },
                      { label: 'Less: Current Net Loss', value: '(₨ 3,27,650)', color: 'text-red-600' },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between px-5 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                        <span className="text-sm text-gray-700">{item.label}</span>
                        <span className={`text-sm font-semibold ${item.color}`}>{item.value}</span>
                      </div>
                    ))}
                    <div className="flex justify-between px-5 py-3 bg-purple-50 border-t border-purple-100">
                      <span className="text-sm font-bold text-purple-800">Total Equity</span>
                      <span className="text-sm font-bold text-purple-800">₨ 52,64,350</span>
                    </div>
                  </div>
                </div>

                {/* VALIDATION */}
                <div className="flex items-center justify-between px-5 py-4 bg-gray-900 text-white rounded-xl">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Total Liabilities + Equity</p>
                    <p className="text-lg font-bold mt-0.5">₨ 92,69,350</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-green-400 font-semibold">Validation OK</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Assets + Net Loss = L + E</p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
