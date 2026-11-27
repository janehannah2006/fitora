import { useState } from 'react';
import {
  BarChart3,
  Calendar,
  CreditCard,
  Dumbbell,
  Menu,
  Plus,
  Trash2,
  Users,
  UserCheck,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FitoraLogo } from '../components/FitoraLogo';
import { useFitora } from '../context/FitoraContext';
import { ADMIN_REVENUE_DATA } from '../data/fitoraData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FitnessProgram, MemberAccount, ProgramCategory, Trainer } from '../types/fitora';

type AdminTab = 'overview' | 'members' | 'trainers' | 'programs' | 'plans' | 'bookings';

const ADMIN_NAV: Array<{ id: AdminTab; label: string; icon: typeof BarChart3 }> = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'trainers', label: 'Trainers', icon: UserCheck },
  { id: 'programs', label: 'Programs', icon: Dumbbell },
  { id: 'plans', label: 'Memberships', icon: CreditCard },
  { id: 'bookings', label: 'Bookings', icon: Calendar },
];

export function AdminDashboardPage() {
  useDocumentTitle('Club Admin Console | FITORA – Fitness Club');
  const {
    members,
    trainers,
    programs,
    plans,
    bookings,
    saveMember,
    deleteMember,
    saveTrainer,
    deleteTrainer,
    saveProgram,
    deleteProgram,
    updatePlan,
    updateBookingStatus,
    deleteBooking,
  } = useFitora();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberPlan, setNewMemberPlan] = useState<'basic' | 'pro' | 'elite'>('pro');

  const [newTrainerName, setNewTrainerName] = useState('');
  const [newTrainerSpec, setNewTrainerSpec] = useState('Strength & Conditioning');
  const [newTrainerExp, setNewTrainerExp] = useState(5);

  const [newProgName, setNewProgName] = useState('');
  const [newProgCategory, setNewProgCategory] = useState<ProgramCategory>('Strength');
  const [newProgDuration, setNewProgDuration] = useState('50 mins');

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName.trim() || !newMemberEmail.trim()) return;
    const created: MemberAccount = {
      id: `mem-${Date.now()}`,
      name: newMemberName.trim(),
      email: newMemberEmail.trim().toLowerCase(),
      phone: '+91 98400 22999',
      role: 'member',
      activePlanId: newMemberPlan,
      billingCycle: 'monthly',
      remainingDays: 30,
      completedWorkouts: 0,
      totalPlannedSessions: 16,
      fitnessProgressPct: 10,
      goal: 'Strength & conditioning',
      joinedDate: new Date().toISOString().slice(0, 10),
      status: 'Active',
    };
    saveMember(created);
    setNewMemberName('');
    setNewMemberEmail('');
  };

  const handleAddTrainer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTrainerName.trim()) return;
    const slug = newTrainerName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    const created: Trainer = {
      id: `tr-${Date.now()}`,
      slug: `${slug}-${Date.now().toString().slice(-3)}`,
      name: newTrainerName.trim(),
      specialization: newTrainerSpec.trim(),
      experienceYears: Number(newTrainerExp) || 4,
      shortBio: 'Coaching specialist at FITORA Anna Nagar East.',
      fullBio: 'Specialist supporting FITORA members across strength and conditioning tracks.',
      rating: 4.8,
      sessionCountLabel: '50+ Sessions',
      image: trainers[0]?.image || '',
      expertise: [newTrainerSpec.trim()],
      certifications: ['Certified Strength & Conditioning Coach'],
      availableSlots: ['07:00 AM – 08:00 AM', '06:00 PM – 07:00 PM'],
      programSlugs: ['strength-training'],
    };
    saveTrainer(created);
    setNewTrainerName('');
  };

  const handleAddProgram = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProgName.trim()) return;
    const slug = newProgName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    const created: FitnessProgram = {
      id: `prog-${Date.now()}`,
      slug: `${slug}-${Date.now().toString().slice(-3)}`,
      name: newProgName.trim(),
      category: newProgCategory,
      shortDescription: `Structured ${newProgCategory.toLowerCase()} training block at FITORA Anna Nagar.`,
      fullDescription: `Comprehensive ${newProgName.trim()} curriculum guided by certified FITORA coaches.`,
      difficulty: 'All Levels',
      duration: newProgDuration,
      caloriesEstimate: '350–500 kcal',
      image: programs[0]?.image || '',
      benefits: ['Structured progression', 'Coach-guided technique checks'],
      weeklySchedule: [{ day: 'Mon / Wed / Fri', time: '07:00 AM', focus: 'Core Training Block' }],
      leadTrainerId: trainers[0]?.id || 'tr-arjun',
    };
    saveProgram(created);
    setNewProgName('');
  };

  return (
    <div className="min-h-screen bg-[#101010] text-white flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between border-r border-[#343434] bg-[#191919] p-5">
        <div className="space-y-8">
          <div className="px-2">
            <FitoraLogo />
            <p className="text-xs text-[#FF9A45] mt-1 font-medium">Club Management Console</p>
          </div>
          <nav className="space-y-1.5">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#FF7626] text-[#101010] font-semibold'
                      : 'text-[#B5B5B5] hover:bg-[#222222] hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 pt-4 border-t border-[#343434]">
          <Link
            to="/dashboard"
            className="w-full flex items-center justify-center py-2.5 px-3 rounded-xl border border-[#343434] bg-[#222222] text-xs font-semibold text-white hover:border-[#FF7626]"
          >
            Member Dashboard
          </Link>
          <Link
            to="/"
            className="w-full flex items-center justify-center py-2.5 px-3 rounded-xl border border-[#343434] bg-[#101010] text-xs font-semibold text-[#B5B5B5] hover:text-white"
          >
            Back to Website
          </Link>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/70" onClick={() => setDrawerOpen(false)} />
          <aside className="relative w-72 max-w-[80vw] bg-[#191919] border-r border-[#343434] p-5 flex flex-col justify-between z-10">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <FitoraLogo />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="w-9 h-9 rounded-lg border border-[#343434] flex items-center justify-center text-[#B5B5B5]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="space-y-1.5">
                {ADMIN_NAV.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setTab(item.id);
                        setDrawerOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                        tab === item.id
                          ? 'bg-[#FF7626] text-[#101010] font-semibold'
                          : 'text-[#B5B5B5]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>
        </div>
      )}

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-[#343434] bg-[#101010] px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden w-10 h-10 rounded-lg border border-[#343434] bg-[#191919] flex items-center justify-center"
            >
              <Menu className="w-5 h-5" />
            </button>
            <p className="text-xs sm:text-sm text-[#B5B5B5]">
              <span>Club Operations</span>
              <span className="mx-2">/</span>
              <span className="text-white font-medium capitalize">{tab}</span>
            </p>
          </div>
          <Link to="/" className="text-xs font-semibold text-[#FF9A45] hover:underline">
            View Public Site
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto space-y-8">
          {/* OVERVIEW */}
          {tab === 'overview' && (
            <>
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
                  Club Operations Overview
                </h1>
                <p className="text-sm text-[#B5B5B5] mt-1">
                  Manage members, coaching roster, fitness programs, memberships, and revenue.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-xl border border-[#343434] bg-[#222222] p-5">
                  <p className="text-xs text-[#B5B5B5]">Active Members</p>
                  <p className="font-display text-3xl font-extrabold text-white tabular-nums mt-1">
                    {members.length}
                  </p>
                </div>
                <div className="rounded-xl border border-[#343434] bg-[#222222] p-5">
                  <p className="text-xs text-[#B5B5B5]">Coaching Roster</p>
                  <p className="font-display text-3xl font-extrabold text-white tabular-nums mt-1">
                    {trainers.length}
                  </p>
                </div>
                <div className="rounded-xl border border-[#343434] bg-[#222222] p-5">
                  <p className="text-xs text-[#B5B5B5]">Active Programs</p>
                  <p className="font-display text-3xl font-extrabold text-white tabular-nums mt-1">
                    {programs.length}
                  </p>
                </div>
                <div className="rounded-xl border border-[#343434] bg-[#222222] p-5">
                  <p className="text-xs text-[#B5B5B5]">Scheduled Bookings</p>
                  <p className="font-display text-3xl font-extrabold text-[#FF7626] tabular-nums mt-1">
                    {bookings.length}
                  </p>
                </div>
              </div>

              <section className="rounded-2xl border border-[#343434] bg-[#191919] p-6">
                <h2 className="font-display text-2xl font-bold uppercase text-white mb-1">
                  Monthly Club Revenue (INR)
                </h2>
                <p className="text-xs text-[#B5B5B5] mb-6">
                  Monthly membership and personal coaching revenue trend
                </p>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ADMIN_REVENUE_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#343434" />
                      <XAxis dataKey="month" stroke="#B5B5B5" fontSize={12} />
                      <YAxis stroke="#B5B5B5" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#191919',
                          borderColor: '#343434',
                          color: '#FFFFFF',
                          borderRadius: '8px',
                          fontSize: '12px',
                        }}
                      />
                      <Bar
                        dataKey="revenue"
                        name="Revenue (₹)"
                        fill="#FF7626"
                        radius={[6, 6, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>
            </>
          )}

          {/* MEMBERS CRUD */}
          {tab === 'members' && (
            <div className="space-y-6">
              <h1 className="font-display text-3xl font-extrabold uppercase text-white">
                Member Management
              </h1>

              <form
                onSubmit={handleAddMember}
                className="rounded-xl border border-[#343434] bg-[#191919] p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
              >
                <div>
                  <label className="block text-xs text-[#B5B5B5] mb-1">Member Name</label>
                  <input
                    type="text"
                    value={newMemberName}
                    onChange={(e) => setNewMemberName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#B5B5B5] mb-1">Email</label>
                  <input
                    type="email"
                    value={newMemberEmail}
                    onChange={(e) => setNewMemberEmail(e.target.value)}
                    placeholder="member@fitoraclub.in"
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#B5B5B5] mb-1">Plan</label>
                  <select
                    value={newMemberPlan}
                    onChange={(e) => setNewMemberPlan(e.target.value as 'basic' | 'pro' | 'elite')}
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3 py-2 text-sm text-white"
                  >
                    <option value="basic">Basic</option>
                    <option value="pro">Pro</option>
                    <option value="elite">Elite</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg bg-[#FF7626] text-[#101010] text-xs font-semibold hover:bg-[#FF9A45]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Member</span>
                </button>
              </form>

              <div className="rounded-xl border border-[#343434] bg-[#191919] overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="border-b border-[#343434] text-xs uppercase text-[#B5B5B5]">
                      <th className="py-3.5 px-4">Member</th>
                      <th className="py-3.5 px-4">Plan</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#343434] text-sm">
                    {members.map((m) => (
                      <tr key={m.id} className="hover:bg-[#222222]/60">
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-white">{m.name}</p>
                          <p className="text-xs text-[#B5B5B5]">{m.email}</p>
                        </td>
                        <td className="py-3.5 px-4 capitalize text-white">{m.activePlanId}</td>
                        <td className="py-3.5 px-4">
                          <button
                            type="button"
                            onClick={() =>
                              saveMember({
                                ...m,
                                status: m.status === 'Active' ? 'Paused' : 'Active',
                              })
                            }
                            className={`text-xs font-semibold ${
                              m.status === 'Active' ? 'text-[#FF9A45]' : 'text-[#B5B5B5]'
                            }`}
                          >
                            {m.status}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => deleteMember(m.id)}
                            aria-label={`Remove ${m.name}`}
                            className="p-2 rounded-lg text-[#B5B5B5] hover:text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TRAINERS CRUD */}
          {tab === 'trainers' && (
            <div className="space-y-6">
              <h1 className="font-display text-3xl font-extrabold uppercase text-white">
                Trainer Management
              </h1>

              <form
                onSubmit={handleAddTrainer}
                className="rounded-xl border border-[#343434] bg-[#191919] p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
              >
                <div>
                  <label className="block text-xs text-[#B5B5B5] mb-1">Trainer Name</label>
                  <input
                    type="text"
                    value={newTrainerName}
                    onChange={(e) => setNewTrainerName(e.target.value)}
                    placeholder="e.g., Vikram S"
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#B5B5B5] mb-1">Specialization</label>
                  <input
                    type="text"
                    value={newTrainerSpec}
                    onChange={(e) => setNewTrainerSpec(e.target.value)}
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#B5B5B5] mb-1">Experience (Yrs)</label>
                  <input
                    type="number"
                    min={1}
                    value={newTrainerExp}
                    onChange={(e) => setNewTrainerExp(Number(e.target.value))}
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3 py-2 text-sm text-white font-mono-num"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg bg-[#FF7626] text-[#101010] text-xs font-semibold hover:bg-[#FF9A45]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Trainer</span>
                </button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trainers.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-xl border border-[#343434] bg-[#191919] p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-semibold text-white">{t.name}</p>
                      <p className="text-xs text-[#FF9A45]">{t.specialization}</p>
                      <p className="text-xs text-[#B5B5B5] font-mono-num mt-0.5">
                        {t.experienceYears} yrs · {t.rating.toFixed(1)} rating
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteTrainer(t.id)}
                      aria-label={`Delete ${t.name}`}
                      className="p-2 rounded-lg text-[#B5B5B5] hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROGRAMS CRUD */}
          {tab === 'programs' && (
            <div className="space-y-6">
              <h1 className="font-display text-3xl font-extrabold uppercase text-white">
                Program Management
              </h1>

              <form
                onSubmit={handleAddProgram}
                className="rounded-xl border border-[#343434] bg-[#191919] p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
              >
                <div>
                  <label className="block text-xs text-[#B5B5B5] mb-1">Program Title</label>
                  <input
                    type="text"
                    value={newProgName}
                    onChange={(e) => setNewProgName(e.target.value)}
                    placeholder="e.g., Olympic Lifting"
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#B5B5B5] mb-1">Category</label>
                  <select
                    value={newProgCategory}
                    onChange={(e) => setNewProgCategory(e.target.value as ProgramCategory)}
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3 py-2 text-sm text-white"
                  >
                    <option value="Strength">Strength</option>
                    <option value="Cardio">Cardio</option>
                    <option value="Yoga">Yoga</option>
                    <option value="HIIT">HIIT</option>
                    <option value="Weight Loss">Weight Loss</option>
                    <option value="Personal Training">Personal Training</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#B5B5B5] mb-1">Duration</label>
                  <input
                    type="text"
                    value={newProgDuration}
                    onChange={(e) => setNewProgDuration(e.target.value)}
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3 py-2 text-sm text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg bg-[#FF7626] text-[#101010] text-xs font-semibold hover:bg-[#FF9A45]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Program</span>
                </button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {programs.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl border border-[#343434] bg-[#191919] p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-semibold text-white">{p.name}</p>
                      <p className="text-xs text-[#B5B5B5]">
                        {p.category} · {p.duration} · {p.difficulty}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteProgram(p.id)}
                      aria-label={`Delete ${p.name}`}
                      className="p-2 rounded-lg text-[#B5B5B5] hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PLANS CRUD */}
          {tab === 'plans' && (
            <div className="space-y-6">
              <h1 className="font-display text-3xl font-extrabold uppercase text-white">
                Membership Plan Pricing
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {plans.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl border border-[#343434] bg-[#191919] p-5 space-y-4"
                  >
                    <h2 className="font-display text-2xl font-bold uppercase text-white">
                      {p.name}
                    </h2>
                    <div>
                      <label className="block text-xs text-[#B5B5B5] mb-1">
                        Monthly Base Price (INR)
                      </label>
                      <input
                        type="number"
                        value={p.monthlyPrice}
                        onChange={(e) =>
                          updatePlan({ ...p, monthlyPrice: Number(e.target.value) || 0 })
                        }
                        className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3 py-2 text-sm font-mono-num text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#B5B5B5] mb-1">Target Audience</label>
                      <input
                        type="text"
                        value={p.audience}
                        onChange={(e) => updatePlan({ ...p, audience: e.target.value })}
                        className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3 py-2 text-sm text-white"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BOOKINGS CRUD */}
          {tab === 'bookings' && (
            <div className="space-y-6">
              <h1 className="font-display text-3xl font-extrabold uppercase text-white">
                Booking Management
              </h1>
              <div className="rounded-xl border border-[#343434] bg-[#191919] overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b border-[#343434] text-xs uppercase text-[#B5B5B5]">
                      <th className="py-3.5 px-4">Ref</th>
                      <th className="py-3.5 px-4">Member</th>
                      <th className="py-3.5 px-4">Session</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#343434] text-sm">
                    {bookings.map((b) => (
                      <tr key={b.id} className="hover:bg-[#222222]/60">
                        <td className="py-3.5 px-4 font-mono-num text-[#FF9A45]">
                          {b.referenceCode}
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-white">{b.memberName}</p>
                          <p className="text-xs text-[#B5B5B5]">{b.memberPhone}</p>
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="text-white">{b.programName}</p>
                          <p className="text-xs text-[#B5B5B5] font-mono-num">
                            {b.trainerName} · {b.date} · {b.timeSlot}
                          </p>
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            value={b.status}
                            onChange={(e) =>
                              updateBookingStatus(
                                b.id,
                                e.target.value as 'Confirmed' | 'Completed' | 'Cancelled'
                              )
                            }
                            className="rounded-lg border border-[#343434] bg-[#101010] px-2.5 py-1.5 text-xs text-white"
                          >
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => deleteBooking(b.id)}
                            aria-label={`Delete booking ${b.referenceCode}`}
                            className="p-2 rounded-lg text-[#B5B5B5] hover:text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
