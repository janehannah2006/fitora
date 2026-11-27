import { useState } from 'react';
import { ArrowLeft, CheckCircle2, CreditCard, ShieldCheck } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useFitora } from '../context/FitoraContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { BillingCycle } from '../types/fitora';

export function CheckoutPage() {
  useDocumentTitle(
    'Membership Checkout | FITORA Fitness Club',
    'Complete your membership enrollment for FITORA Fitness Club in Anna Nagar, Chennai.'
  );

  const [params] = useSearchParams();
  const { plans, currentUser, activateMembership } = useFitora();

  const initialPlanId = (params.get('plan') as 'basic' | 'pro' | 'elite') || 'pro';
  const initialCycle = (params.get('cycle') as BillingCycle) || 'monthly';

  const [planId, setPlanId] = useState<'basic' | 'pro' | 'elite'>(
    plans.some((p) => p.id === initialPlanId) ? initialPlanId : 'pro'
  );
  const [cycle, setCycle] = useState<BillingCycle>(
    ['monthly', 'quarterly', 'annual'].includes(initialCycle) ? initialCycle : 'monthly'
  );

  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [error, setError] = useState('');
  const [receiptCode, setReceiptCode] = useState<string | null>(null);

  const selectedPlan = plans.find((p) => p.id === planId) || plans[1];
  const multiplier = cycle === 'monthly' ? 1 : cycle === 'quarterly' ? 2.7 : 9.6;
  const totalAmount = Math.round(selectedPlan.monthlyPrice * multiplier);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.trim().replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone number.');
      return;
    }

    setError('');
    activateMembership(planId, cycle, {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
    });
    setReceiptCode(`MEM-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  if (receiptCode) {
    return (
      <div className="pt-28 pb-20 bg-[#101010] min-h-screen px-4">
        <div className="max-w-xl mx-auto rounded-2xl border border-[#343434] bg-[#191919] p-8 text-center space-y-5">
          <CheckCircle2 className="w-12 h-12 text-[#FF7626] mx-auto" />
          <h1 className="font-display text-4xl font-extrabold uppercase text-white">
            Membership Activated
          </h1>
          <p className="text-sm text-[#B5B5B5]">
            Welcome to FITORA Anna Nagar. Your membership has been updated to{' '}
            <strong className="text-white">{selectedPlan.name}</strong>.
          </p>

          <div className="rounded-xl border border-[#343434] bg-[#222222] p-5 text-left space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-[#B5B5B5]">Confirmation Reference</span>
              <span className="font-mono-num font-semibold text-[#FF9A45]">{receiptCode}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#B5B5B5]">Selected Plan</span>
              <span className="font-semibold text-white">{selectedPlan.name} ({cycle})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#B5B5B5]">Membership Total</span>
              <span className="font-mono-num font-semibold text-white">
                ₹{totalAmount.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/dashboard"
              className="px-6 py-3 rounded-lg bg-[#FF7626] text-[#101010] font-semibold text-sm hover:bg-[#FF9A45]"
            >
              Open Member Dashboard
            </Link>
            <Link
              to="/book"
              className="px-6 py-3 rounded-lg border border-[#343434] bg-[#222222] text-white font-semibold text-sm hover:border-[#FF7626]"
            >
              Book First Session
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 md:pt-24 pb-20 bg-[#101010] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/membership"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#B5B5B5] hover:text-white mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Membership Plans</span>
        </Link>

        <h1 className="font-display text-4xl font-extrabold uppercase text-white mb-2">
          Membership Checkout
        </h1>
        <p className="text-sm text-[#B5B5B5] mb-8">
          Complete your enrollment for FITORA Fitness Club in Anna Nagar East, Chennai.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleCheckout}
            className="lg:col-span-7 rounded-2xl border border-[#343434] bg-[#191919] p-6 sm:p-8 space-y-5"
          >
            {error && (
              <div className="rounded-lg border border-red-800/70 bg-red-950/40 px-4 py-3 text-sm text-red-300">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="co-plan" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
                  Membership Plan
                </label>
                <select
                  id="co-plan"
                  value={planId}
                  onChange={(e) => setPlanId(e.target.value as 'basic' | 'pro' | 'elite')}
                  className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                >
                  {plans.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (₹{p.monthlyPrice.toLocaleString('en-IN')}/mo)
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="co-cycle" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
                  Billing Cadence
                </label>
                <select
                  id="co-cycle"
                  value={cycle}
                  onChange={(e) => setCycle(e.target.value as BillingCycle)}
                  className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                >
                  <option value="monthly">Monthly</option>
                  <option value="quarterly">Quarterly (10% off)</option>
                  <option value="annual">Annual (20% off)</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="co-name" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
                Full Name
              </label>
              <input
                id="co-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Karthik Subramanian"
                className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="co-email" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
                  Email Address
                </label>
                <input
                  id="co-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.in"
                  className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="co-phone" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
                  Mobile Number
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98400 00000"
                  className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-[#B5B5B5] mb-2">
                Payment Method
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'upi', label: 'UPI / QR' },
                  { id: 'card', label: 'Card' },
                  { id: 'netbanking', label: 'NetBanking' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id as 'upi' | 'card' | 'netbanking')}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-semibold transition-colors ${
                      paymentMethod === opt.id
                        ? 'border-[#FF7626] bg-[#FF7626]/15 text-[#FF9A45]'
                        : 'border-[#343434] bg-[#101010] text-[#B5B5B5] hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#FF7626] text-[#101010] font-semibold text-sm hover:bg-[#FF9A45] transition-colors"
            >
              <CreditCard className="w-4 h-4" />
              <span>Confirm & Activate (₹{totalAmount.toLocaleString('en-IN')})</span>
            </button>
          </form>

          <aside className="lg:col-span-5 rounded-2xl border border-[#343434] bg-[#222222] p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-bold uppercase text-white">
              Order Summary
            </h2>
            <div className="space-y-3 text-sm border-b border-[#343434] pb-5">
              <div className="flex justify-between">
                <span className="text-[#B5B5B5]">Selected Tier</span>
                <span className="font-semibold text-white">{selectedPlan.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#B5B5B5]">Billing Cycle</span>
                <span className="capitalize text-white">{cycle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#B5B5B5]">Club Location</span>
                <span className="text-white">Anna Nagar East, Chennai</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#343434]">
                <span className="font-semibold text-white">Total Due</span>
                <span className="font-display text-2xl font-extrabold text-[#FF7626] tabular-nums">
                  ₹{totalAmount.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-[#B5B5B5] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#FF7626] shrink-0 mt-0.5" />
              <span>
                Instant membership activation grants immediate access to the Member Dashboard,
                workout blocks, and priority session scheduling.
              </span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
