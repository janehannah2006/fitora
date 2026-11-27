import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFitora } from '../context/FitoraContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ProfilePage() {
  useDocumentTitle('Member Profile | FITORA Fitness Club');
  const { currentUser, updateCurrentProfile } = useFitora();

  const [name, setName] = useState(currentUser.name);
  const [phone, setPhone] = useState(currentUser.phone);
  const [goal, setGoal] = useState(currentUser.goal);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentProfile({ name: name.trim(), phone: phone.trim(), goal: goal.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="pt-24 pb-20 bg-[#101010] min-h-screen px-4">
      <div className="max-w-2xl mx-auto rounded-2xl border border-[#343434] bg-[#191919] p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between gap-4 border-b border-[#343434] pb-5">
          <div>
            <h1 className="font-display text-3xl font-extrabold uppercase text-white">
              Member Profile
            </h1>
            <p className="text-xs text-[#B5B5B5] mt-1">{currentUser.email}</p>
          </div>
          <Link
            to="/dashboard"
            className="px-4 py-2 rounded-lg border border-[#343434] bg-[#222222] text-xs font-semibold text-white hover:border-[#FF7626]"
          >
            Back to Dashboard
          </Link>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          {saved && (
            <div className="rounded-lg border border-[#FF7626]/50 bg-[#FF7626]/10 px-4 py-2.5 text-xs text-[#FF9A45] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Profile details updated.</span>
            </div>
          )}
          <div>
            <label htmlFor="pf-name" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
              Full Name
            </label>
            <input
              id="pf-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="pf-phone" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
              Mobile Number
            </label>
            <input
              id="pf-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="pf-goal" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
              Training Goal
            </label>
            <input
              id="pf-goal"
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#FF7626] text-[#101010] font-semibold text-sm hover:bg-[#FF9A45]"
          >
            Save Profile Changes
          </button>
        </form>
      </div>
    </div>
  );
}
