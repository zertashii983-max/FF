import React, { useState } from 'react';
import { X, Smartphone, CreditCard, Globe, Wallet, Copy, CheckCircle, Loader2, ShieldCheck } from 'lucide-react';
import { Package, PaymentMethod } from '../types';
import { PAYMENT_METHODS, JAZZCASH_DETAILS } from '../constants';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: Package;
  uid: string;
  onSuccess: (transactionId: string) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ 
  isOpen, 
  onClose, 
  selectedPackage, 
  uid,
  onSuccess 
}) => {
  const [step, setStep] = useState<'method' | 'details'>('method');
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [transactionId, setTransactionId] = useState('');
  const [amountPaid, setAmountPaid] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  if (!isOpen) return null;

  const handleMethodSelect = (method: PaymentMethod) => {
    if (!method.available) return;
    setSelectedMethod(method);
    setStep('details');
  };

  const handleVerify = () => {
    if (!transactionId || !amountPaid) return;
    
    setIsVerifying(true);
    // Simulate API verification delay
    setTimeout(() => {
      setIsVerifying(false);
      onSuccess(transactionId);
      // Reset state after success closes modal
      setTimeout(() => {
        setStep('method');
        setTransactionId('');
        setAmountPaid('');
        setSelectedMethod(null);
      }, 500);
    }, 2000);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'smartphone': return <Smartphone size={20} />;
      case 'credit-card': return <CreditCard size={20} />;
      case 'wallet': return <Wallet size={20} />;
      default: return <Globe size={20} />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]">
      <div className="bg-slate-900 w-full max-w-md rounded-2xl border border-slate-800 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900">
          <div>
            <h2 className="text-lg font-bold text-white">Complete Payment</h2>
            <p className="text-xs text-slate-400 flex items-center gap-1">
              <ShieldCheck size={12} className="text-emerald-500" /> 
              Secure checkout for UID: <span className="font-mono text-slate-300">{uid}</span>
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto custom-scrollbar">
          
          {step === 'method' && (
            <div className="space-y-3">
              <p className="text-sm text-slate-400 mb-2 font-medium">Select Payment Method</p>
              {PAYMENT_METHODS.map((method) => (
                <button
                  key={method.id}
                  onClick={() => handleMethodSelect(method)}
                  disabled={!method.available}
                  className={`w-full flex items-center p-3 rounded-xl border transition-all group
                    ${method.available 
                      ? 'bg-slate-800/50 border-slate-700 hover:border-orange-500/50 hover:bg-slate-800 cursor-pointer' 
                      : 'bg-slate-900 border-slate-800 opacity-60 cursor-not-allowed'}`}
                >
                  <div className={`w-12 h-12 rounded-lg ${method.color} flex items-center justify-center text-white shadow-lg mr-4 group-hover:scale-105 transition-transform`}>
                    {getIcon(method.icon)}
                  </div>
                  <div className="text-left flex-1">
                    <div className="font-bold text-slate-200">{method.name}</div>
                    <div className="text-xs text-slate-500">
                      {method.available ? 'Instant Delivery' : 'Coming Soon'}
                    </div>
                  </div>
                  {method.available && (
                    <div className="w-6 h-6 rounded-full border-2 border-slate-600 group-hover:border-orange-500" />
                  )}
                </button>
              ))}
            </div>
          )}

          {step === 'details' && selectedMethod && (
            <div className="animate-[slideIn_0.3s_ease-out]">
               <button 
                onClick={() => setStep('method')}
                className="text-xs text-orange-500 font-medium mb-4 hover:underline flex items-center gap-1"
              >
                ← Back to methods
              </button>

              {selectedMethod.id === 'jazzcash' ? (
                <div className="space-y-6">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-yellow-500" />
                    <h3 className="font-bold text-white mb-4">Scan or Send Money</h3>
                    
                    <div className="bg-white p-2 w-48 h-48 mx-auto rounded-lg mb-4">
                        <img src={JAZZCASH_DETAILS.qrCodeUrl} alt="JazzCash QR" className="w-full h-full object-cover" />
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between py-2 border-b border-slate-800">
                        <span className="text-slate-400">Account Title</span>
                        <span className="font-medium text-slate-200">{JAZZCASH_DETAILS.accountName}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-slate-800 items-center">
                        <span className="text-slate-400">Account Number</span>
                        <div className="flex items-center gap-2">
                           <span className="font-mono font-bold text-orange-400 text-base">{JAZZCASH_DETAILS.accountNumber}</span>
                           <button className="text-slate-500 hover:text-white"><Copy size={14} /></button>
                        </div>
                      </div>
                      <div className="flex justify-between py-2 items-center">
                        <span className="text-slate-400">Amount to Send</span>
                        <span className="font-bold text-white text-lg">{selectedPackage.price}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">Transaction ID (TID)</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 1234567890"
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">Amount Paid</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 500"
                        value={amountPaid}
                        onChange={(e) => setAmountPaid(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>

                  <button 
                    onClick={handleVerify}
                    disabled={!transactionId || !amountPaid || isVerifying}
                    className={`w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all
                      ${(!transactionId || !amountPaid) 
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 shadow-lg shadow-orange-900/20'
                      }`}
                  >
                    {isVerifying ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        <CheckCircle size={20} />
                        VERIFY PAYMENT
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-500">
                    Auto-verification takes 1-2 minutes. Do not close window.
                  </p>
                </div>
              ) : (
                <div className="text-center py-10">
                  <p>Method implementation missing.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;