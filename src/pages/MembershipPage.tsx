import { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useFitora } from '../context/FitoraContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { BillingCycle } from '../types/fitora';

const CYCLE_META: Record<BillingCycle, { label: string; multiplier: number; discountNote: string }> = {
  monthly: { label: 'Monthly', multiplier: 1, discountNote: 'Standard monthly billing' },
  quarterly: { label: 'Quarterly', multiplier: 2.7, discountNote: '10% quarterly savings (3 months)' },
  annual: { label: 'Annual', multiplier: 9.6, discountNote: '20% annual savings (12 months)' },
};

const FAQ_ITEMS = [
  {
    q: 'Can I freeze or pause my membership when travelling?',
    a: 'Yes. Quarterly and annual members can pause their active membership for up to 30 days per year directly through our Anna Nagar reception or member dashboard.',
  },
  {
    q: 'Can I upgrade or switch my plan later?',
    a: 'Yes. Members can switch between Basic, Pro, and Elite tiers at any point inside the Member Dashboard or through the checkout page.',
  },
  {
    q: 'Are group HIIT and Yoga classes included in Basic?',
    a: 'Basic covers full gym floor, strength racks, cardio machines, lockers, and an onboarding fitness assessment. Unlimited group classes begin on the Pro tier.',
  },
  {
    q: 'What happens during the initial fitness assessment?',
    a: 'A coach evaluates joint mobility, movement patterns, and baseline conditioning to map out a realistic 8-week training schedule.',
  },
];

export function MembershipPage() {
  useDocumentTitle(
    'Membership Plans | FITORA – Anna Nagar, Chennai',
    'Compare Basic, Pro, and Elite fitness memberships with monthly, quarterly, and annual billing options at FITORA.'
  );

  const { plans } = useFitora();
  const navigate = useNavigate();
  const [cycle, setCycle] = useState<BillingCycle>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const computeTotal = (monthlyPrice: number) => {
    return Math.round(monthlyPrice * CYCLE_META[cycle].multiplier);
  };

  const computePerMonth = (monthlyPrice: number) => {
    if (cycle === 'monthly') return monthlyPrice;
    if (cycle === 'quarterly') return Math.round(monthlyPrice * 0.9);
    return Math.round(monthlyPrice * 0.8);
  };

  return (
    <div className="pt-20 md:pt-24 pb-20 bg-[#101010] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs text-[#B5B5B5] mb-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-[#FF9A45]">Membership</span>
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
            Membership Plans
          </h1>
          <p className="text-base text-[#B5B5B5] mt-2">
            Flexible membership tiers tailored for independent lifting, group conditioning, and
            one-on-one coaching.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="mt-6 inline-flex items-center gap-1 p-1.5 rounded-xl bg-[#191919] border border-[#343434]">
            {(['monthly', 'quarterly', 'annual'] as BillingCycle[]).map((key) => {
              const active = cycle === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCycle(key)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FF7626] text-[#101010]'
                      : 'text-[#B5B5B5] hover:text-white'
                  }`}
                >
                  {CYCLE_META[key].label}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#FF9A45] mt-2.5">{CYCLE_META[cycle].discountNote}</p>
        </div>

        {/* 3 Plan Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch mb-16">
          {plans.map((plan) => {
            const perMonth = computePerMonth(plan.monthlyPrice);
            const billedTotal = computeTotal(plan.monthlyPrice);
            const isPopular = Boolean(plan.popular);

            return (
              <article
                key={plan.id}
                className={`rounded-2xl border p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                  isPopular
                    ? 'border-[#FF7626] bg-gradient-to-b from-[#FF7626]/18 via-[#222222] to-[#191919]'
                    : 'border-[#343434] bg-[#222222]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <h2 className="font-display text-3xl font-bold uppercase text-white">
                      {plan.name}
                    </h2>
                    {isPopular && (
                      <span className="text-xs font-semibold text-[#FF9A45] uppercase tracking-wider">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#B5B5B5] mb-6">{plan.audience}</p>

                  <div className="pb-6 border-b border-[#343434]">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-5xl font-extrabold text-white tabular-nums">
                        ₹{perMonth.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm text-[#B5B5B5]">/ month</span>
                    </div>
                    {cycle !== 'monthly' && (
                      <p className="text-xs text-[#B5B5B5] mt-1.5 font-mono-num">
                        Billed ₹{billedTotal.toLocaleString('en-IN')}{' '}
                        {cycle === 'quarterly' ? 'every 3 months' : 'annually'}
                      </p>
                    )}
                  </div>

                  <ul className="space-y-3 py-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-white">
                        <Check className="w-4 h-4 text-[#FF7626] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(`/checkout?plan=${plan.id}&cycle=${cycle}`)}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-semibold text-sm transition-colors ${
                    isPopular
                      ? 'bg-[#FF7626] text-[#101010] hover:bg-[#FF9A45]'
                      : 'border border-[#343434] bg-[#191919] text-white hover:border-[#FF7626]'
                  }`}
                >
                  <span>Choose {plan.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            );
          })}
        </div>

        {/* Concrete Feature Comparison Table */}
        <section className="rounded-2xl border border-[#343434] bg-[#191919] p-6 sm:p-8 mb-16">
          <h2 className="font-display text-3xl font-bold uppercase text-white mb-6">
            Plan Limits & Feature Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[#343434] text-xs uppercase tracking-wider text-[#B5B5B5]">
                  <th className="py-3.5 pr-4 font-semibold">Club Benefit</th>
                  <th className="py-3.5 px-4 font-semibold">Basic</th>
                  <th className="py-3.5 px-4 font-semibold text-[#FF9A45]">Pro</th>
                  <th className="py-3.5 pl-4 font-semibold">Elite</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#343434] text-sm">
                <tr>
                  <td className="py-4 pr-4 font-medium text-white">Club Floor Hours</td>
                  <td className="py-4 px-4 text-[#B5B5B5]">{plans[0]?.limits.clubAccess}</td>
                  <td className="py-4 px-4 text-white">{plans[1]?.limits.clubAccess}</td>
                  <td className="py-4 pl-4 text-white">{plans[2]?.limits.clubAccess}</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-medium text-white">Group Classes</td>
                  <td className="py-4 px-4 text-[#B5B5B5]">{plans[0]?.limits.groupClasses}</td>
                  <td className="py-4 px-4 text-white">{plans[1]?.limits.groupClasses}</td>
                  <td className="py-4 pl-4 text-white">{plans[2]?.limits.groupClasses}</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-medium text-white">Coach Sessions</td>
                  <td className="py-4 px-4 text-[#B5B5B5]">{plans[0]?.limits.coachingSessions}</td>
                  <td className="py-4 px-4 text-white">{plans[1]?.limits.coachingSessions}</td>
                  <td className="py-4 pl-4 text-white">{plans[2]?.limits.coachingSessions}</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-medium text-white">Nutrition Guidance</td>
                  <td className="py-4 px-4 text-[#B5B5B5]">{plans[0]?.limits.nutritionCheckins}</td>
                  <td className="py-4 px-4 text-white">{plans[1]?.limits.nutritionCheckins}</td>
                  <td className="py-4 pl-4 text-white">{plans[2]?.limits.nutritionCheckins}</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-medium text-white">Body Composition</td>
                  <td className="py-4 px-4 text-[#B5B5B5]">{plans[0]?.limits.bodyScans}</td>
                  <td className="py-4 px-4 text-white">{plans[1]?.limits.bodyScans}</td>
                  <td className="py-4 pl-4 text-white">{plans[2]?.limits.bodyScans}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#B5B5B5]/80 mt-5">
            All prices are listed in Indian Rupees (INR), inclusive of club locker and shower access.
          </p>
        </section>

        {/* FAQ Section */}
        <section className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl font-bold uppercase text-white text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-[#343434] bg-[#191919] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-semibold text-white">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#FF7626] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[#B5B5B5] leading-relaxed border-t border-[#343434]/60 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
