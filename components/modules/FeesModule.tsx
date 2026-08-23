import React, { useState } from 'react';
import { 
  CreditCard, DollarSign, Plus, CheckCircle2, Clock, 
  AlertCircle, Receipt, Printer, Search, Sparkles, X, 
  ArrowUpRight, Download 
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { FeeRecord, PaymentTransaction } from '../../types';

export const FeesModule: React.FC = () => {
  const { 
    t, feeRecords, paymentTransactions, recordPayment, 
    setSelectedReceipt, students, schoolSettings 
  } = useSchool();

  const [activeTab, setActiveTab] = useState<'invoices' | 'history'>('invoices');
  const [searchQuery, setSearchQuery] = useState('');
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [selectedFee, setSelectedFee] = useState<FeeRecord | null>(null);

  // Form states for recording payment
  const [payAmount, setPayAmount] = useState<number>(100);
  const [payMethod, setPayMethod] = useState<'EVC Plus' | 'Zaad' | 'Sahal' | 'Cash' | 'Credit Card' | 'Bank Transfer'>('EVC Plus');
  const [payRef, setPayRef] = useState(`EVC-${Math.floor(10000000 + Math.random() * 90000000)}`);
  const [paySuccess, setPaySuccess] = useState(false);

  const filteredInvoices = feeRecords.filter(f => 
    f.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.className.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalCollected = feeRecords.reduce((acc, f) => acc + f.paidAmount, 0);
  const totalPending = feeRecords.reduce((acc, f) => acc + f.remainingBalance, 0);

  const handleOpenPay = (fee: FeeRecord) => {
    setSelectedFee(fee);
    setPayAmount(fee.remainingBalance > 0 ? fee.remainingBalance : fee.totalAmount);
    setPayRef(`TXN-${Math.floor(10000000 + Math.random() * 90000000)}`);
    setIsPayModalOpen(true);
  };

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFee || payAmount <= 0) return;

    const newTxn = recordPayment({
      feeRecordId: selectedFee.id,
      studentId: selectedFee.studentId,
      studentName: selectedFee.studentName,
      amount: payAmount,
      paymentMethod: payMethod,
      transactionReference: payRef,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      receivedBy: 'School Finance Bursar'
    });

    setIsPayModalOpen(false);
    setSelectedReceipt(newTxn);
    setPaySuccess(true);
    setTimeout(() => setPaySuccess(false), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <CreditCard className="w-6 h-6 text-amber-600" />
            {t.fees} & Financial Accounts
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tuition fees management, mobile money payments (EVC Plus, Zaad), and official payment receipts.
          </p>
        </div>
      </div>

      {paySuccess && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Payment recorded successfully! Receipt generated.
          </div>
        </div>
      )}

      {/* Financial Metric Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 block">Total Tuition Billed</span>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            ${totalCollected + totalPending}
          </p>
          <span className="text-[10px] text-slate-400">{feeRecords.length} Active Student Invoices</span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 block">{t.collectedFees}</span>
          <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            ${totalCollected}
          </p>
          <span className="text-[10px] text-emerald-600 font-semibold">
            {Math.round((totalCollected / (totalCollected + totalPending)) * 100)}% Collection Rate
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 block">{t.pendingFees}</span>
          <p className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1">
            ${totalPending}
          </p>
          <span className="text-[10px] text-amber-600 font-semibold">Outstanding balance</span>
        </div>
      </div>

      {/* Tabs: Invoices vs Transaction History */}
      <div className="flex border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('invoices')}
          className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'invoices'
              ? 'border-amber-600 text-amber-600 dark:text-amber-400'
              : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Student Fee Invoices ({feeRecords.length})
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'history'
              ? 'border-amber-600 text-amber-600 dark:text-amber-400'
              : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Payment Transactions Log ({paymentTransactions.length})
        </button>
      </div>

      {/* 1. Invoices Tab */}
      {activeTab === 'invoices' && (
        <div className="space-y-4">
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search invoices by student name, ID, class..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase font-semibold text-[10px] tracking-wider">
                    <th className="py-3.5 px-4">Student</th>
                    <th className="py-3.5 px-4">Fee Item & Term</th>
                    <th className="py-3.5 px-4">Total Amount</th>
                    <th className="py-3.5 px-4">Paid Amount</th>
                    <th className="py-3.5 px-4">Remaining</th>
                    <th className="py-3.5 px-4">Due Date</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredInvoices.map(fee => (
                    <tr key={fee.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                        {fee.studentName}
                        <span className="block text-[10px] text-slate-400 font-normal">{fee.studentId} • {fee.className}</span>
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                        {fee.feeType}
                        <span className="block text-[10px] text-slate-400">{fee.term}</span>
                      </td>
                      <td className="py-3 px-4 font-mono font-bold">${fee.totalAmount}</td>
                      <td className="py-3 px-4 font-mono text-emerald-600 font-semibold">${fee.paidAmount}</td>
                      <td className="py-3 px-4 font-mono font-bold text-amber-600">${fee.remainingBalance}</td>
                      <td className="py-3 px-4 font-mono text-slate-500">{fee.dueDate}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          fee.status === 'paid' 
                            ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600' 
                            : fee.status === 'partial' 
                            ? 'bg-blue-50 dark:bg-blue-950 text-blue-600' 
                            : 'bg-amber-50 dark:bg-amber-950 text-amber-600'
                        }`}>
                          {fee.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        {fee.status !== 'paid' ? (
                          <button
                            onClick={() => handleOpenPay(fee)}
                            className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow-sm cursor-pointer"
                          >
                            {t.recordPayment}
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              const relatedTxn = paymentTransactions.find(t => t.feeRecordId === fee.id) || {
                                id: `txn-${Date.now()}`,
                                feeRecordId: fee.id,
                                studentId: fee.studentId,
                                studentName: fee.studentName,
                                amount: fee.totalAmount,
                                paymentMethod: 'EVC Plus',
                                transactionReference: 'EVC-88392019',
                                date: '2026-03-01 10:30',
                                receivedBy: 'School Accounts'
                              };
                              setSelectedReceipt(relatedTxn);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs hover:bg-slate-200 flex items-center gap-1 ml-auto"
                          >
                            <Receipt className="w-3.5 h-3.5" />
                            {t.printReceipt}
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
      )}

      {/* 2. Transactions Log Tab */}
      {activeTab === 'history' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase font-semibold text-[10px] tracking-wider">
                  <th className="py-3.5 px-4">Receipt #</th>
                  <th className="py-3.5 px-4">Student</th>
                  <th className="py-3.5 px-4">Method</th>
                  <th className="py-3.5 px-4">Reference</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Date & Time</th>
                  <th className="py-3.5 px-4 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {paymentTransactions.map(txn => (
                  <tr key={txn.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="py-3 px-4 font-mono font-bold text-slate-900 dark:text-white">
                      #{txn.id.substring(0, 10)}
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                      {txn.studentName}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-[10px]">
                        {txn.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-500">
                      {txn.transactionReference}
                    </td>
                    <td className="py-3 px-4 font-mono font-black text-emerald-600 text-sm">
                      ${txn.amount}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-400">
                      {txn.date}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedReceipt(txn)}
                        className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 font-bold text-xs hover:bg-blue-100 flex items-center gap-1 ml-auto cursor-pointer"
                      >
                        <Receipt className="w-3.5 h-3.5" />
                        Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal: Process / Record Payment */}
      {isPayModalOpen && selectedFee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-md shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Record Fee Payment</h3>
              <button onClick={() => setIsPayModalOpen(false)} className="p-1 rounded-xl text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 mb-4 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Student:</span>
                <span className="font-bold text-slate-900 dark:text-white">{selectedFee.studentName}</span>
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-slate-500">Invoice:</span>
                <span className="font-semibold text-slate-900 dark:text-white">{selectedFee.feeType} ({selectedFee.term})</span>
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-slate-500">Outstanding Balance:</span>
                <span className="font-bold text-amber-600 font-mono">${selectedFee.remainingBalance}</span>
              </div>
            </div>

            <form onSubmit={handleProcessPayment} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold mb-1">Payment Method</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['EVC Plus', 'Zaad', 'Sahal', 'Cash', 'Credit Card', 'Bank Transfer'] as const).map(m => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => setPayMethod(m)}
                      className={`p-2 rounded-xl text-[11px] font-bold border transition-all ${
                        payMethod === m 
                          ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300' 
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Amount to Pay ($ USD)</label>
                <input
                  type="number"
                  min={1}
                  max={selectedFee.remainingBalance}
                  value={payAmount}
                  onChange={(e) => setPayAmount(Number(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-base font-bold font-mono text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Transaction Ref / Mobile Number</label>
                <input
                  type="text"
                  value={payRef}
                  onChange={(e) => setPayRef(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 font-mono"
                  required
                />
              </div>

              <div className="pt-3 flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setIsPayModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-600 text-white font-bold hover:bg-amber-500 shadow-md shadow-amber-600/30"
                >
                  Confirm & Print Receipt
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
