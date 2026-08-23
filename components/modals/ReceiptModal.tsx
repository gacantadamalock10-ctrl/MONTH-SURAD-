import React from 'react';
import { Receipt, Printer, X, CheckCircle2, DollarSign, GraduationCap } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const ReceiptModal: React.FC = () => {
  const { selectedReceipt, setSelectedReceipt, schoolSettings, t } = useSchool();

  if (!selectedReceipt) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white text-slate-900 rounded-3xl w-full max-w-lg shadow-2xl border border-slate-200 overflow-hidden my-auto print:m-0 print:p-0 print:border-none print:shadow-none print:max-w-none print:w-full">
        {/* Modal Header Action Bar (Hidden on print) */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-emerald-400" />
            <span className="font-bold text-sm">Official Payment Receipt</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              {t.printReceipt}
            </button>
            <button
              onClick={() => setSelectedReceipt(null)}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Body */}
        <div className="p-6 sm:p-8 space-y-5 print:p-6">
          {/* Top Brand */}
          <div className="text-center border-b border-dashed border-slate-300 pb-4">
            <div className="w-10 h-10 mx-auto rounded-2xl bg-slate-900 text-white flex items-center justify-center mb-2 shadow">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-black text-slate-900">{schoolSettings.schoolName}</h2>
            <p className="text-[11px] text-slate-500 font-medium">{schoolSettings.address} • Tel: {schoolSettings.phone}</p>
            <div className="inline-block mt-2 px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-wider">
              OFFICIAL PAYMENT RECEIPT
            </div>
          </div>

          {/* Receipt Info Meta */}
          <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
            <div>
              <span className="text-[10px] text-slate-400 block font-bold uppercase">Receipt #</span>
              <span className="font-mono font-bold text-slate-900">REC-{selectedReceipt.id.substring(0, 8).toUpperCase()}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block font-bold uppercase">Date & Time</span>
              <span className="font-mono text-slate-700">{selectedReceipt.date}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-bold uppercase">Student Name</span>
              <span className="font-bold text-slate-900">{selectedReceipt.studentName}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block font-bold uppercase">Student ID</span>
              <span className="font-mono text-slate-700">{selectedReceipt.studentId}</span>
            </div>
          </div>

          {/* Payment breakdown */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-600 font-bold uppercase text-[10px] border-b border-slate-200">
                  <th className="py-2.5 px-3">Description</th>
                  <th className="py-2.5 px-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-3 px-3">
                    <p className="font-bold text-slate-900">Term Tuition & Educational Services</p>
                    <p className="text-[10px] text-slate-400">Method: {selectedReceipt.paymentMethod} (Ref: {selectedReceipt.transactionReference})</p>
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-black text-base text-slate-900">
                    ${selectedReceipt.amount}.00
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Amount Paid Big Callout */}
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Payment Status: PAID IN FULL</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-emerald-600 block uppercase font-bold">Total Paid</span>
              <span className="text-xl font-black text-emerald-700 font-mono">${selectedReceipt.amount}.00</span>
            </div>
          </div>

          {/* Footer & Signature */}
          <div className="pt-4 border-t border-dashed border-slate-300 flex items-end justify-between text-xs text-slate-500">
            <div>
              <p className="text-[10px]">Received By: <strong>{selectedReceipt.receivedBy}</strong></p>
              <p className="text-[9px] text-slate-400 mt-1">Thank you for your prompt educational investment.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-8 border-b border-slate-400 mb-1 flex items-center justify-center italic text-[10px] text-slate-400">
                Authorized
              </div>
              <p className="text-[9px] font-bold uppercase text-slate-600">Accounts Office</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
