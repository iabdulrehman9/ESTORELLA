import React, { useState } from 'react';
import { 
  CreditCard, AlertCircle, CheckCircle, Clock, Filter, Search, 
  ChevronDown, Download, Plus, Eye, DollarSign, Calendar,
  Building2, FileText, TrendingUp, AlertTriangle, Printer
} from 'lucide-react';

export default function SupplierPayables() {
  const [activeTab, setActiveTab] = useState('payables');
  const [selectedSupplier, setSelectedSupplier] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
  const [selectedInvoice, setSelectedInvoice] = useState('');
  const [expandedVoucher, setExpandedVoucher] = useState(null);

  const stats = [
    { label: 'Total Outstanding', value: '₨ 48,50,000', icon: CreditCard, color: 'blue' },
    { label: 'Overdue', value: '₨ 12,00,000', icon: AlertCircle, color: 'red' },
    { label: 'Paid This Month', value: '₨ 36,00,000', icon: CheckCircle, color: 'green' },
  ];

  const payables = [
    { invoice: 'PSO-2024-1234', supplier: 'PSO', purchaseDate: '20-Oct-2024', dueDate: '20-Nov-2024', invoiceAmount: '₨ 18,50,000', paid: '₨ 10,00,000', outstanding: '₨ 8,50,000', overdueDays: 0, status: 'PARTIAL' },
    { invoice: 'PSO-2024-1220', supplier: 'PSO', purchaseDate: '05-Oct-2024', dueDate: '05-Nov-2024', invoiceAmount: '₨ 14,75,000', paid: '₨ 0', outstanding: '₨ 14,75,000', overdueDays: 21, status: 'UNPAID' },
    { invoice: 'SHELL-2024-890', supplier: 'Shell', purchaseDate: '01-Oct-2024', dueDate: '01-Nov-2024', invoiceAmount: '₨ 22,00,000', paid: '₨ 22,00,000', outstanding: '₨ 0', overdueDays: null, status: 'PAID' },
  ];

  const agingData = [
    { supplier: 'PSO', current: '₨ 8,50,000', d1_30: '₨ 14,75,000', d31_60: '₨ 0', d61_90: '₨ 0', d90plus: '₨ 0', total: '₨ 23,25,000' },
    { supplier: 'Shell', current: '₨ 14,75,000', d1_30: '₨ 0', d31_60: '₨ 0', d61_90: '₨ 0', d90plus: '₨ 0', total: '₨ 14,75,000' },
    { supplier: 'Total', current: '₨ 23,25,000', d1_30: '₨ 14,75,000', d31_60: '₨ 0', d61_90: '₨ 0', d90plus: '₨ 0', total: '₨ 38,00,000', isTotal: true },
  ];

  const paymentHistory = [
    { date: '25-Oct-2024', supplier: 'PSO', invoice: 'PSO-2024-1234', amount: '₨ 10,00,000', method: 'Bank Transfer', ref: 'HBL-TXN-4521', approvedBy: 'Ali Hassan', voucher: 'VCH-045' },
    { date: '20-Oct-2024', supplier: 'Shell', invoice: 'SHELL-2024-890', amount: '₨ 22,00,000', method: 'Cheque', ref: 'CHQ-1234', approvedBy: 'Ali Hassan', voucher: 'VCH-038' },
  ];

  const statusBadge = (status) => {
    if (status === 'PAID') return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">PAID</span>;
    if (status === 'UNPAID') return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">UNPAID</span>;
    if (status === 'PARTIAL') return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">PARTIAL</span>;
  };

  const tabs = [
    { id: 'payables', label: 'Payables List' },
    { id: 'payment', label: 'Make Payment' },
    { id: 'aging', label: 'Supplier Aging' },
    { id: 'history', label: 'Payment History' },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Supplier Payables & OMC Accounts</h1>
        <p className="text-gray-500 text-sm mt-1">Manage outstanding invoices and supplier payments</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
            <div className={`p-3 rounded-xl ${s.color === 'blue' ? 'bg-blue-50' : s.color === 'red' ? 'bg-red-50' : 'bg-green-50'}`}>
              <s.icon className={`w-5 h-5 ${s.color === 'blue' ? 'text-blue-600' : s.color === 'red' ? 'text-red-600' : 'text-green-600'}`} />
            </div>
            <div>
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className={`text-lg font-bold ${s.color === 'blue' ? 'text-blue-700' : s.color === 'red' ? 'text-red-700' : 'text-green-700'}`}>{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-100 flex overflow-x-auto">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === t.id ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* Payables List Tab */}
          {activeTab === 'payables' && (
            <div>
              <div className="flex flex-wrap gap-3 mb-5">
                <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">All Suppliers</option>
                  <option>PSO</option>
                  <option>Shell</option>
                </select>
                <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">All Statuses</option>
                  <option>Unpaid</option>
                  <option>Partial</option>
                  <option>Paid</option>
                </select>
                <input type="date" className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="From" />
                <input type="date" className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="To" />
                <button className="ml-auto flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                  <Download className="w-4 h-4" /> Export
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-gray-600 text-left">
                      {['Invoice No', 'Supplier', 'Purchase Date', 'Due Date', 'Invoice Amount', 'Paid', 'Outstanding', 'Overdue Days', 'Status', 'Actions'].map(h => (
                        <th key={h} className="px-4 py-3 font-semibold text-xs uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {payables.map((row, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 font-mono text-blue-600 font-medium">{row.invoice}</td>
                        <td className="px-4 py-3 font-medium text-gray-800">{row.supplier}</td>
                        <td className="px-4 py-3 text-gray-600">{row.purchaseDate}</td>
                        <td className="px-4 py-3 text-gray-600">{row.dueDate}</td>
                        <td className="px-4 py-3 font-medium text-gray-800">{row.invoiceAmount}</td>
                        <td className="px-4 py-3 text-green-700">{row.paid}</td>
                        <td className="px-4 py-3 font-semibold text-red-700">{row.outstanding}</td>
                        <td className="px-4 py-3">
                          {row.overdueDays === null ? '—' : row.overdueDays === 0 ? <span className="text-gray-400">0</span> : <span className="text-red-600 font-semibold">{row.overdueDays} days</span>}
                        </td>
                        <td className="px-4 py-3">{statusBadge(row.status)}</td>
                        <td className="px-4 py-3">
                          {row.status !== 'PAID' ? (
                            <button onClick={() => setActiveTab('payment')} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors">Pay</button>
                          ) : (
                            <button className="px-3 py-1.5 border border-gray-200 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors flex items-center gap-1"><Eye className="w-3 h-3" />View</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Make Payment Tab */}
          {activeTab === 'payment' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <h3 className="text-base font-semibold text-gray-800 mb-4">Payment Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Supplier</label>
                    <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>PSO</option>
                      <option>Shell</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Select Invoice</label>
                    <select onChange={e => setSelectedInvoice(e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">-- Select Invoice --</option>
                      <option value="PSO-2024-1234">PSO-2024-1234 (Outstanding: ₨8,50,000)</option>
                      <option value="PSO-2024-1220">PSO-2024-1220 (Outstanding: ₨14,75,000)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Payment Date</label>
                    <input type="date" defaultValue="2024-10-26" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Amount to Pay (₨)</label>
                    <input type="number" placeholder="8,50,000" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    {selectedInvoice === 'PSO-2024-1234' && <p className="text-xs text-blue-600 mt-1">Outstanding Balance: ₨ 8,50,000</p>}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                    <div className="flex gap-3">
                      {[['cash', 'Cash'], ['cheque', 'Cheque'], ['bank_transfer', 'Bank Transfer']].map(([val, label]) => (
                        <label key={val} className={`flex items-center gap-2 px-4 py-2.5 border rounded-lg cursor-pointer transition-colors ${paymentMethod === val ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                          <input type="radio" name="method" value={val} checked={paymentMethod === val} onChange={e => setPaymentMethod(e.target.value)} className="hidden" />
                          <span className="text-sm font-medium">{label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  {paymentMethod === 'cheque' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Cheque No.</label>
                      <input type="text" placeholder="e.g. CHQ-001234" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                  )}
                  {paymentMethod === 'bank_transfer' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Bank Reference No.</label>
                      <input type="text" placeholder="e.g. HBL-TXN-4521" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Approved By</label>
                    <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Ali Hassan (Owner)</option>
                      <option>Ahmad Khan (Manager)</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                    <textarea rows={3} placeholder="Optional payment notes..." className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
                <button className="mt-4 w-full py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors shadow-sm">
                  Post Payment
                </button>
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-800 mb-4">Journal Preview</h3>
                <div className="bg-gray-900 rounded-xl p-5 font-mono text-sm text-green-400">
                  <p className="text-gray-400 text-xs mb-3">// Auto-generated Journal Entry</p>
                  <p className="text-yellow-300 mb-2">Dr: Supplier Payable (PSO)</p>
                  <p className="text-white ml-4">₨ 8,50,000</p>
                  <div className="border-t border-gray-700 my-3" />
                  <p className="text-yellow-300 mb-2">    Cr: Bank — HBL</p>
                  <p className="text-white ml-8">₨ 8,50,000</p>
                  <div className="border-t border-gray-700 my-3" />
                  <p className="text-green-400 text-xs">✓ Balanced</p>
                </div>
                <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4">
                  <p className="text-xs font-semibold text-blue-700 mb-1">📋 Payment Summary</p>
                  <div className="space-y-1 text-xs text-blue-800">
                    <div className="flex justify-between"><span>Supplier</span><span className="font-medium">PSO</span></div>
                    <div className="flex justify-between"><span>Invoice</span><span className="font-medium">PSO-2024-1234</span></div>
                    <div className="flex justify-between"><span>Payment Amount</span><span className="font-bold">₨ 8,50,000</span></div>
                    <div className="flex justify-between"><span>Method</span><span className="font-medium">Bank Transfer</span></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Supplier Aging Tab */}
          {activeTab === 'aging' && (
            <div>
              <h3 className="text-base font-semibold text-gray-800 mb-4">Supplier Aging Analysis</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-gray-600">
                      {['Supplier', 'Current (0)', '1-30 Days', '31-60 Days', '61-90 Days', '90+ Days', 'Total Outstanding'].map(h => (
                        <th key={h} className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {agingData.map((row, i) => (
                      <tr key={i} className={row.isTotal ? 'bg-blue-50 font-bold' : 'hover:bg-gray-50 transition-colors'}>
                        <td className="px-4 py-3 font-medium text-gray-800">{row.supplier}</td>
                        <td className="px-4 py-3 text-gray-600">{row.current}</td>
                        <td className="px-4 py-3 text-amber-700 bg-amber-50/50">{row.d1_30}</td>
                        <td className="px-4 py-3 text-orange-700">{row.d31_60}</td>
                        <td className="px-4 py-3 text-red-700">{row.d61_90}</td>
                        <td className="px-4 py-3 text-red-900 font-semibold">{row.d90plus}</td>
                        <td className="px-4 py-3 text-blue-700 font-bold">{row.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex gap-3 flex-wrap">
                <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded bg-gray-200 inline-block"></span>Current</span>
                <span className="flex items-center gap-1.5 text-xs text-amber-600"><span className="w-3 h-3 rounded bg-amber-200 inline-block"></span>1-30 Days</span>
                <span className="flex items-center gap-1.5 text-xs text-orange-600"><span className="w-3 h-3 rounded bg-orange-200 inline-block"></span>31-60 Days</span>
                <span className="flex items-center gap-1.5 text-xs text-red-600"><span className="w-3 h-3 rounded bg-red-200 inline-block"></span>61-90 Days</span>
                <span className="flex items-center gap-1.5 text-xs text-red-900"><span className="w-3 h-3 rounded bg-red-400 inline-block"></span>90+ Days</span>
              </div>
            </div>
          )}

          {/* Payment History Tab */}
          {activeTab === 'history' && (
            <div>
              <div className="flex justify-between items-center mb-5">
                <h3 className="text-base font-semibold text-gray-800">Payment History</h3>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                  <Printer className="w-4 h-4" /> Print
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-gray-600">
                      {['Date', 'Supplier', 'Invoice', 'Amount', 'Method', 'Reference', 'Approved By', 'Journal Voucher'].map(h => (
                        <th key={h} className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {paymentHistory.map((row, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 text-gray-600">{row.date}</td>
                        <td className="px-4 py-3 font-medium text-gray-800">{row.supplier}</td>
                        <td className="px-4 py-3 font-mono text-blue-600">{row.invoice}</td>
                        <td className="px-4 py-3 font-semibold text-gray-800">{row.amount}</td>
                        <td className="px-4 py-3 text-gray-600">{row.method}</td>
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">{row.ref}</td>
                        <td className="px-4 py-3 text-gray-600">{row.approvedBy}</td>
                        <td className="px-4 py-3 font-mono text-green-600 font-medium">{row.voucher}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
