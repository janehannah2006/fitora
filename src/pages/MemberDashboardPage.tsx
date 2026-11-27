import { useEffect, useState } from 'react';
import {
  Activity,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  Dumbbell,
  Flame,
  LayoutDashboard,
  Menu,
  Play,
  Shield,
  Square,
  TrendingUp,
  User,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FitoraLogo } from '../components/FitoraLogo';
import { useFitora } from '../context/FitoraContext';
import {
  CONSISTENCY_DATA,
  MONTHLY_PROGRESS_DATA,
  WEEKLY_ACTIVITY_DATA,
} from '../data/fitoraData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

type DashboardTab = 'overview' | 'membership' | 'workouts' | 'bookings' | 'progress' | 'profile';

const SIDEBAR_ITEMS: Array<{ id: DashboardTab; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'membership', label: 'My Membership', icon: CreditCard },
  { id: 'workouts', label: 'My Workouts', icon: Dumbbell },
  { id: 'bookings', label: 'Bookings', icon: Calendar },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
  { id: 'profile', label: 'Profile', icon: User },
];

export function MemberDashboardPage() {
  useDocumentTitle('Member Dashboard | FITORA – Fitness Club');
  const {
    currentUser,
    plans,
    bookings,
    workouts,
    updateCurrentProfile,
    activateMembership,
    updateBookingStatus,
    toggleWorkoutExercise,
    completeWorkoutBlock,
  } = useFitora();

  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chartRange, setChartRange] = useState<'4w' | '6m'>('6m');
  const [activeWorkoutId, setActiveWorkoutId] = useState<string | null>(null);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [profileSaved, setProfileSaved] = useState(false);

  const [editName, setEditName] = useState(currentUser.name);
  const [editPhone, setEditPhone] = useState(currentUser.phone);
  const [editGoal, setEditGoal] = useState(currentUser.goal);

  useEffect(() => {
    setEditName(currentUser.name);
    setEditPhone(currentUser.phone);
    setEditGoal(currentUser.goal);
  }, [currentUser]);

  useEffect(() => {
    if (!activeWorkoutId) return;
    const interval = setInterval(() => {
      setTimerSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [activeWorkoutId]);

  const activePlan = plans.find((p) => p.id === currentUser.activePlanId) || plans[1];
  const activeWorkout = workouts.find((w) => w.id === activeWorkoutId) || null;
  const userBookings = bookings.filter(
    (b) =>
      b.memberEmail.toLowerCase() === currentUser.email.toLowerCase() ||
      b.memberName.toLowerCase() === currentUser.name.toLowerCase()
  );

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleFinishActiveWorkout = () => {
    if (activeWorkoutId) {
      completeWorkoutBlock(activeWorkoutId);
      setActiveWorkoutId(null);
      setTimerSeconds(0);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentProfile({
      name: editName.trim() || currentUser.name,
      phone: editPhone.trim() || currentUser.phone,
      goal: editGoal.trim() || currentUser.goal,
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#101010] text-white flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between border-r border-[#343434] bg-[#191919] p-5">
        <div className="space-y-8">
          <div className="px-2">
            <FitoraLogo />
          </div>

          <nav className="space-y-1.5" aria-label="Member Dashboard Navigation">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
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
            to="/admin"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-[#FF7626]/60 text-xs font-semibold text-[#FF9A45] hover:bg-[#FF7626]/10 transition-colors"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Club Admin Console</span>
          </Link>
          <Link
            to="/"
            className="w-full flex items-center justify-center py-2.5 px-3 rounded-xl border border-[#343434] bg-[#222222] text-xs font-semibold text-white hover:border-[#FF7626] transition-colors"
          >
            Back to Website
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[80vw] bg-[#191919] border-r border-[#343434] p-5 flex flex-col justify-between z-10">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <FitoraLogo />
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="w-9 h-9 rounded-lg border border-[#343434] flex items-center justify-center text-[#B5B5B5]"
                  aria-label="Close sidebar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="space-y-1.5">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setSidebarOpen(false);
                      }}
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
                to="/admin"
                className="w-full flex items-center justify-center py-2.5 px-3 rounded-xl border border-[#FF7626]/60 text-xs font-semibold text-[#FF9A45]"
              >
                Club Admin Console
              </Link>
              <Link
                to="/"
                className="w-full flex items-center justify-center py-2.5 px-3 rounded-xl border border-[#343434] bg-[#222222] text-xs font-semibold text-white"
              >
                Back to Website
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-[#343434] bg-[#101010] px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-10 h-10 rounded-lg border border-[#343434] bg-[#191919] flex items-center justify-center text-white"
              aria-label="Open dashboard menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <p className="text-xs sm:text-sm text-[#B5B5B5] truncate">
              <span>FITORA Member</span>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-white font-medium capitalize">{activeTab}</span>
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/book"
              className="px-3.5 py-2 rounded-lg bg-[#FF7626] text-[#101010] text-xs font-semibold hover:bg-[#FF9A45] whitespace-nowrap"
            >
              Book Session
            </Link>
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className="w-9 h-9 rounded-full border border-[#343434] bg-[#222222] text-xs font-bold text-[#FF9A45] flex items-center justify-center"
              title={currentUser.name}
            >
              {currentUser.name.charAt(0).toUpperCase()}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto space-y-8">
          {/* Active Workout Runner Banner */}
          {activeWorkout && (
            <div className="rounded-2xl border border-[#FF7626] bg-[#191919] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FF7626]/20 text-[#FF7626] flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#FF9A45] font-medium">Active Training Session</p>
                  <h2 className="font-display text-2xl font-bold uppercase text-white">
                    {activeWorkout.title}
                  </h2>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono-num text-2xl font-bold text-white">
                  {formatTimer(timerSeconds)}
                </span>
                <button
                  type="button"
                  onClick={handleFinishActiveWorkout}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FF7626] text-[#101010] text-xs font-semibold hover:bg-[#FF9A45]"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Complete Workout</span>
                </button>
              </div>
            </div>
          )}

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <>
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
                  Welcome Back, {currentUser.name.split(' ')[0]}
                </h1>
                <p className="text-sm text-[#B5B5B5] mt-1">
                  Track your membership status, training consistency, and today’s programmed blocks.
                </p>
              </div>

              {/* 4 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="rounded-xl border border-[#343434] bg-[#222222] p-5 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#FF7626]/15 text-[#FF7626] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#B5B5B5]">Active Membership</p>
                    <p className="font-display text-2xl font-bold uppercase text-white">
                      {activePlan.name} Plan
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#343434] bg-[#222222] p-5 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#FF7626]/15 text-[#FF7626] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#B5B5B5]">Days Left</p>
                    <p className="font-display text-2xl font-bold uppercase text-white tabular-nums">
                      {currentUser.remainingDays} Days
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#343434] bg-[#222222] p-5 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#FF7626]/15 text-[#FF7626] flex items-center justify-center shrink-0">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#B5B5B5]">Completed / Total</p>
                    <p className="font-display text-2xl font-bold uppercase text-white tabular-nums">
                      {currentUser.completedWorkouts} / {currentUser.totalPlannedSessions} Sessions
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#343434] bg-[#222222] p-5 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#FF7626]/15 text-[#FF7626] flex items-center justify-center shrink-0">
                    <Flame className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#B5B5B5]">Fitness Progress</p>
                    <p className="font-display text-2xl font-bold uppercase text-[#FF9A45] tabular-nums">
                      {currentUser.fitnessProgressPct}%
                    </p>
                  </div>
                </div>
              </div>

              {/* Chart + Today's Workout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <section className="lg:col-span-7 rounded-2xl border border-[#343434] bg-[#191919] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div>
                      <h2 className="font-display text-2xl font-bold uppercase text-white">
                        Your Progress
                      </h2>
                      <p className="text-xs text-[#B5B5B5]">
                        Strength & session consistency index
                      </p>
                    </div>
                    <div className="flex items-center gap-1 p-1 rounded-lg bg-[#101010] border border-[#343434]">
                      <button
                        type="button"
                        onClick={() => setChartRange('4w')}
                        className={`px-3 py-1 rounded text-xs font-medium ${
                          chartRange === '4w'
                            ? 'bg-[#FF7626] text-[#101010] font-semibold'
                            : 'text-[#B5B5B5]'
                        }`}
                      >
                        Last 4 Weeks
                      </button>
                      <button
                        type="button"
                        onClick={() => setChartRange('6m')}
                        className={`px-3 py-1 rounded text-xs font-medium ${
                          chartRange === '6m'
                            ? 'bg-[#FF7626] text-[#101010] font-semibold'
                            : 'text-[#B5B5B5]'
                        }`}
                      >
                        Last 6 Months
                      </button>
                    </div>
                  </div>

                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      {chartRange === '6m' ? (
                        <AreaChart data={MONTHLY_PROGRESS_DATA}>
                          <defs>
                            <linearGradient id="progressFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#FF7626" stopOpacity={0.35} />
                              <stop offset="95%" stopColor="#FF7626" stopOpacity={0} />
                            </linearGradient>
                          </defs>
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
                          <Area
                            type="monotone"
                            dataKey="strengthIndex"
                            name="Strength Index"
                            stroke="#FF7626"
                            strokeWidth={2.5}
                            fill="url(#progressFill)"
                          />
                        </AreaChart>
                      ) : (
                        <LineChart data={CONSISTENCY_DATA}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#343434" />
                          <XAxis dataKey="week" stroke="#B5B5B5" fontSize={12} />
                          <YAxis stroke="#B5B5B5" fontSize={12} domain={[50, 100]} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#191919',
                              borderColor: '#343434',
                              color: '#FFFFFF',
                              borderRadius: '8px',
                              fontSize: '12px',
                            }}
                          />
                          <Line
                            type="monotone"
                            dataKey="adherence"
                            name="Consistency %"
                            stroke="#FF9A45"
                            strokeWidth={2.5}
                            dot={{ fill: '#FF7626', r: 4 }}
                          />
                        </LineChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                </section>

                <section className="lg:col-span-5 rounded-2xl border border-[#343434] bg-[#191919] p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl font-bold uppercase text-white">
                      Today’s Workout
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('workouts')}
                      className="text-xs font-semibold text-[#FF9A45] hover:underline"
                    >
                      View Exercises
                    </button>
                  </div>

                  <div className="space-y-3">
                    {workouts.map((block) => {
                      const doneCount = block.exercises.filter((e) => e.completed).length;
                      const isRunning = activeWorkoutId === block.id;
                      return (
                        <div
                          key={block.id}
                          className="rounded-xl border border-[#343434] bg-[#222222] p-4 flex items-center justify-between gap-3"
                        >
                          <div>
                            <h3 className="text-sm font-semibold text-white">{block.title}</h3>
                            <p className="text-xs text-[#B5B5B5] mt-0.5 font-mono-num">
                              {block.durationMinutes} min · {doneCount}/{block.exercises.length} sets done
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              if (isRunning) {
                                handleFinishActiveWorkout();
                              } else {
                                setTimerSeconds(0);
                                setActiveWorkoutId(block.id);
                              }
                            }}
                            aria-label={isRunning ? `Finish ${block.title}` : `Start ${block.title}`}
                            className="w-10 h-10 rounded-full bg-[#FF7626] text-[#101010] flex items-center justify-center hover:bg-[#FF9A45] transition-colors shrink-0"
                          >
                            {isRunning ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Play className="w-4 h-4 fill-current ml-0.5" />
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            </>
          )}

          {/* MEMBERSHIP TAB */}
          {activeTab === 'membership' && (
            <div className="space-y-6">
              <h1 className="font-display text-3xl font-extrabold uppercase text-white">
                My Membership
              </h1>
              <div className="rounded-2xl border border-[#FF7626]/60 bg-[#191919] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#FF9A45] uppercase tracking-wider">
                    Current Active Tier ({currentUser.billingCycle})
                  </p>
                  <h2 className="font-display text-4xl font-extrabold uppercase text-white">
                    {activePlan.name} Plan
                  </h2>
                  <p className="text-sm text-[#B5B5B5]">
                    {currentUser.remainingDays} days remaining · {activePlan.audience}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-display text-4xl font-extrabold text-[#FF7626] tabular-nums">
                    ₹{activePlan.monthlyPrice.toLocaleString('en-IN')}
                  </p>
                  <p className="text-xs text-[#B5B5B5]">Monthly rate</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {plans.map((p) => {
                  const isCurrent = p.id === activePlan.id;
                  return (
                    <div
                      key={p.id}
                      className={`rounded-xl border p-5 flex flex-col justify-between gap-4 ${
                        isCurrent
                          ? 'border-[#FF7626] bg-[#222222]'
                          : 'border-[#343434] bg-[#191919]'
                      }`}
                    >
                      <div>
                        <h3 className="font-display text-2xl font-bold uppercase text-white">
                          {p.name}
                        </h3>
                        <p className="font-mono-num text-lg font-bold text-[#FF9A45] mt-1">
                          ₹{p.monthlyPrice.toLocaleString('en-IN')} / mo
                        </p>
                        <ul className="space-y-2 mt-4 text-xs text-[#B5B5B5]">
                          {p.features.map((f) => (
                            <li key={f} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-[#FF7626] shrink-0 mt-0.5" />
                              <span className="text-white">{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button
                        type="button"
                        disabled={isCurrent}
                        onClick={() => activateMembership(p.id, currentUser.billingCycle)}
                        className={`w-full py-2.5 px-4 rounded-lg text-xs font-semibold transition-colors ${
                          isCurrent
                            ? 'bg-[#343434] text-[#B5B5B5] cursor-default'
                            : 'bg-[#FF7626] text-[#101010] hover:bg-[#FF9A45]'
                        }`}
                      >
                        {isCurrent ? 'Current Plan' : `Switch to ${p.name}`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* WORKOUTS TAB */}
          {activeTab === 'workouts' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-3xl font-extrabold uppercase text-white">
                  Today’s Programmed Workouts
                </h1>
                <p className="text-sm text-[#B5B5B5]">
                  Check off exercises as you complete sets, or launch the active workout timer.
                </p>
              </div>

              <div className="space-y-5">
                {workouts.map((block) => (
                  <section
                    key={block.id}
                    className="rounded-2xl border border-[#343434] bg-[#191919] p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#343434] pb-4">
                      <div>
                        <p className="text-xs text-[#FF9A45]">{block.focus}</p>
                        <h2 className="font-display text-2xl font-bold uppercase text-white">
                          {block.title}
                        </h2>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono-num text-[#B5B5B5]">
                          {block.durationMinutes} mins
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setTimerSeconds(0);
                            setActiveWorkoutId(block.id);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF7626] text-[#101010] text-xs font-semibold hover:bg-[#FF9A45]"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Start Workout</span>
                        </button>
                      </div>
                    </div>

                    <div className="divide-y divide-[#343434]">
                      {block.exercises.map((ex) => (
                        <label
                          key={ex.id}
                          className="py-3 flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={ex.completed}
                              onChange={() => toggleWorkoutExercise(block.id, ex.id)}
                              className="w-4 h-4 accent-[#FF7626] rounded"
                            />
                            <span
                              className={`text-sm font-medium ${
                                ex.completed ? 'line-through text-[#B5B5B5]' : 'text-white'
                              }`}
                            >
                              {ex.name}
                            </span>
                          </div>
                          <div className="text-xs font-mono-num text-[#B5B5B5] whitespace-nowrap">
                            {ex.sets} · {ex.rest}
                          </div>
                        </label>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          )}

          {/* BOOKINGS TAB */}
          {activeTab === 'bookings' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl font-extrabold uppercase text-white">
                    Session Bookings
                  </h1>
                  <p className="text-sm text-[#B5B5B5]">
                    Your scheduled training sessions at FITORA Anna Nagar.
                  </p>
                </div>
                <Link
                  to="/book"
                  className="px-4 py-2.5 rounded-lg bg-[#FF7626] text-[#101010] text-xs font-semibold hover:bg-[#FF9A45]"
                >
                  + New Booking
                </Link>
              </div>

              {userBookings.length === 0 ? (
                <div className="rounded-2xl border border-[#343434] bg-[#191919] p-10 text-center space-y-3">
                  <p className="text-base font-semibold text-white">No bookings scheduled yet</p>
                  <p className="text-sm text-[#B5B5B5]">
                    Reserve a one-on-one or group coaching slot to see it appear here.
                  </p>
                  <Link
                    to="/book"
                    className="inline-block mt-2 px-5 py-2.5 rounded-lg bg-[#FF7626] text-[#101010] text-xs font-semibold"
                  >
                    Book a Session
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {userBookings.map((bk) => (
                    <div
                      key={bk.id}
                      className="rounded-xl border border-[#343434] bg-[#191919] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-mono-num text-[#FF9A45]">
                          {bk.referenceCode} · {bk.status}
                        </p>
                        <h3 className="text-base font-semibold text-white">
                          {bk.programName} with {bk.trainerName}
                        </h3>
                        <p className="text-xs text-[#B5B5B5] font-mono-num">
                          {bk.date} · {bk.timeSlot}
                        </p>
                      </div>
                      {bk.status === 'Confirmed' && (
                        <button
                          type="button"
                          onClick={() => updateBookingStatus(bk.id, 'Cancelled')}
                          className="px-3.5 py-2 rounded-lg border border-[#343434] bg-[#222222] text-xs font-medium text-[#B5B5B5] hover:text-white hover:border-red-500/60"
                        >
                          Cancel Session
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* PROGRESS TAB */}
          {activeTab === 'progress' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-3xl font-extrabold uppercase text-white">
                  Training Progress Analytics
                </h1>
                <p className="text-sm text-[#B5B5B5]">
                  Weekly workout activity, monthly volume, and session adherence metrics.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <section className="rounded-2xl border border-[#343434] bg-[#191919] p-6">
                  <h2 className="font-display text-xl font-bold uppercase text-white mb-1">
                    Weekly Workout Activity
                  </h2>
                  <p className="text-xs text-[#B5B5B5] mb-4">Daily active training minutes</p>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={WEEKLY_ACTIVITY_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#343434" />
                        <XAxis dataKey="day" stroke="#B5B5B5" fontSize={12} />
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
                        <Bar dataKey="minutes" name="Minutes" fill="#FF7626" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </section>

                <section className="rounded-2xl border border-[#343434] bg-[#191919] p-6">
                  <h2 className="font-display text-xl font-bold uppercase text-white mb-1">
                    Monthly Progress
                  </h2>
                  <p className="text-xs text-[#B5B5B5] mb-4">Completed sessions & strength index</p>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={MONTHLY_PROGRESS_DATA}>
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
                        <Area
                          type="monotone"
                          dataKey="sessions"
                          name="Sessions"
                          stroke="#FF9A45"
                          fill="#FF7626"
                          fillOpacity={0.25}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </section>

                <section className="lg:col-span-2 rounded-2xl border border-[#343434] bg-[#191919] p-6">
                  <h2 className="font-display text-xl font-bold uppercase text-white mb-1">
                    Workout Consistency
                  </h2>
                  <p className="text-xs text-[#B5B5B5] mb-4">Weekly scheduled vs completed ratio (%)</p>
                  <div className="h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={CONSISTENCY_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#343434" />
                        <XAxis dataKey="week" stroke="#B5B5B5" fontSize={12} />
                        <YAxis stroke="#B5B5B5" fontSize={12} domain={[50, 100]} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#191919',
                            borderColor: '#343434',
                            color: '#FFFFFF',
                            borderRadius: '8px',
                            fontSize: '12px',
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="adherence"
                          name="Adherence %"
                          stroke="#FF7626"
                          strokeWidth={3}
                          dot={{ fill: '#FF9A45', r: 5 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </section>
              </div>
            </div>
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="max-w-xl space-y-6">
              <h1 className="font-display text-3xl font-extrabold uppercase text-white">
                Member Profile
              </h1>
              <form
                onSubmit={handleSaveProfile}
                className="rounded-2xl border border-[#343434] bg-[#191919] p-6 space-y-4"
              >
                {profileSaved && (
                  <div className="rounded-lg border border-[#FF7626]/50 bg-[#FF7626]/10 px-4 py-2.5 text-xs text-[#FF9A45] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Profile details updated.</span>
                  </div>
                )}
                <div>
                  <label className="block text-xs text-[#B5B5B5] mb-1.5" htmlFor="md-email">
                    Account Email
                  </label>
                  <input
                    id="md-email"
                    type="email"
                    disabled
                    value={currentUser.email}
                    className="w-full rounded-lg border border-[#343434] bg-[#101010]/60 px-3.5 py-2.5 text-sm text-[#B5B5B5]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#B5B5B5] mb-1.5" htmlFor="md-name">
                    Full Name
                  </label>
                  <input
                    id="md-name"
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#B5B5B5] mb-1.5" htmlFor="md-phone">
                    Phone Number
                  </label>
                  <input
                    id="md-phone"
                    type="tel"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#B5B5B5] mb-1.5" htmlFor="md-goal">
                    Primary Fitness Goal
                  </label>
                  <input
                    id="md-goal"
                    type="text"
                    value={editGoal}
                    onChange={(e) => setEditGoal(e.target.value)}
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#FF7626] text-[#101010] font-semibold text-sm hover:bg-[#FF9A45]"
                >
                  Save Changes
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
