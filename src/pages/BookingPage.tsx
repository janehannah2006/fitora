import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Clock } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useFitora } from '../context/FitoraContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { BookingRecord } from '../types/fitora';

export function BookingPage() {
  useDocumentTitle(
    'Book a Training Session | FITORA – Anna Nagar, Chennai',
    'Schedule a one-on-one or group training session with certified FITORA coaches in Anna Nagar, Chennai.'
  );

  const [params] = useSearchParams();
  const { trainers, programs, currentUser, createBooking } = useFitora();

  const paramTrainerSlug = params.get('trainer');
  const paramProgramSlug = params.get('program');
  const paramSlot = params.get('slot');

  const initialTrainer =
    trainers.find((t) => t.slug === paramTrainerSlug) || trainers[0];
  const initialProgram =
    programs.find((p) => p.slug === paramProgramSlug) || programs[0];

  const todayStr = new Date().toISOString().split('T')[0];

  const [trainerId, setTrainerId] = useState(initialTrainer?.id || '');
  const [programId, setProgramId] = useState(initialProgram?.id || '');
  const [date, setDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState(
    paramSlot || initialTrainer?.availableSlots[0] || '06:00 AM – 07:00 AM'
  );
  const [memberName, setMemberName] = useState(currentUser.name);
  const [memberEmail, setMemberEmail] = useState(currentUser.email);
  const [memberPhone, setMemberPhone] = useState(currentUser.phone);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<BookingRecord | null>(null);

  const activeTrainer = trainers.find((t) => t.id === trainerId) || trainers[0];
  const activeProgram = programs.find((p) => p.id === programId) || programs[0];

  useEffect(() => {
    if (activeTrainer && !activeTrainer.availableSlots.includes(timeSlot)) {
      setTimeSlot(activeTrainer.availableSlots[0] || '06:00 AM – 07:00 AM');
    }
  }, [activeTrainer, timeSlot]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!trainerId) nextErrors.trainerId = 'Select a trainer.';
    if (!programId) nextErrors.programId = 'Select a program.';
    if (!date || date < todayStr) nextErrors.date = 'Choose today or a future date.';
    if (!timeSlot) nextErrors.timeSlot = 'Select an available time slot.';
    if (memberName.trim().length < 2) nextErrors.memberName = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(memberEmail.trim())) {
      nextErrors.memberEmail = 'Enter a valid email address.';
    }
    if (memberPhone.trim().replace(/\D/g, '').length < 8) {
      nextErrors.memberPhone = 'Enter a valid 10-digit phone number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !activeTrainer || !activeProgram) return;

    const record = createBooking({
      trainerId: activeTrainer.id,
      trainerName: activeTrainer.name,
      programId: activeProgram.id,
      programName: activeProgram.name,
      date,
      timeSlot,
      memberName: memberName.trim(),
      memberEmail: memberEmail.trim().toLowerCase(),
      memberPhone: memberPhone.trim(),
    });
    setConfirmation(record);
  };

  if (confirmation) {
    return (
      <div className="pt-28 pb-20 bg-[#101010] min-h-screen px-4">
        <div className="max-w-xl mx-auto rounded-2xl border border-[#343434] bg-[#191919] p-8 space-y-6">
          <div className="text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#FF7626] mx-auto" />
            <h1 className="font-display text-4xl font-extrabold uppercase text-white">
              Session Confirmed
            </h1>
            <p className="text-sm text-[#B5B5B5]">
              Your training slot is reserved at FITORA Anna Nagar East. Present your reference code
              at reception upon arrival.
            </p>
          </div>

          <div className="rounded-xl border border-[#343434] bg-[#222222] p-5 space-y-3 text-sm">
            <div className="flex justify-between items-center pb-2.5 border-b border-[#343434]">
              <span className="text-[#B5B5B5]">Booking Reference</span>
              <span className="font-mono-num text-base font-bold text-[#FF9A45]">
                {confirmation.referenceCode}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#B5B5B5]">Program</span>
              <span className="font-semibold text-white">{confirmation.programName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#B5B5B5]">Coach</span>
              <span className="font-semibold text-white">{confirmation.trainerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#B5B5B5]">Date</span>
              <span className="font-mono-num text-white">{confirmation.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#B5B5B5]">Time Slot</span>
              <span className="font-mono-num text-white">{confirmation.timeSlot}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#B5B5B5]">Member</span>
              <span className="text-white">{confirmation.memberName}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="px-5 py-2.5 rounded-lg border border-[#343434] bg-[#222222] text-sm font-semibold text-white hover:border-[#FF7626]"
            >
              Book Another Session
            </button>
            <Link
              to="/dashboard"
              className="px-5 py-2.5 rounded-lg bg-[#FF7626] text-sm font-semibold text-[#101010] hover:bg-[#FF9A45]"
            >
              View in Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 md:pt-24 pb-20 bg-[#101010] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs text-[#B5B5B5] mb-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-[#FF9A45]">Book a Session</span>
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
            Book a Training Session
          </h1>
          <p className="text-base text-[#B5B5B5] mt-2 max-w-2xl">
            Choose a coach, training program, date, and open time slot at our Anna Nagar club.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-2xl border border-[#343434] bg-[#191919] p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bk-trainer" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
                  1. Select Trainer
                </label>
                <select
                  id="bk-trainer"
                  value={trainerId}
                  onChange={(e) => setTrainerId(e.target.value)}
                  className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                >
                  {trainers.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} – {t.specialization}
                    </option>
                  ))}
                </select>
                {errors.trainerId && <p className="text-xs text-red-400 mt-1">{errors.trainerId}</p>}
              </div>

              <div>
                <label htmlFor="bk-program" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
                  2. Select Program
                </label>
                <select
                  id="bk-program"
                  value={programId}
                  onChange={(e) => setProgramId(e.target.value)}
                  className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                >
                  {programs.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.duration})
                    </option>
                  ))}
                </select>
                {errors.programId && <p className="text-xs text-red-400 mt-1">{errors.programId}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="bk-date" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
                3. Choose Date
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-[#FF7626] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="bk-date"
                  type="date"
                  min={todayStr}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg border border-[#343434] bg-[#101010] pl-10 pr-3.5 py-2.5 text-sm font-mono-num text-white focus:border-[#FF7626] focus:outline-none"
                />
              </div>
              {errors.date && <p className="text-xs text-red-400 mt-1">{errors.date}</p>}
            </div>

            <div>
              <span className="block text-xs font-medium text-[#B5B5B5] mb-2">
                4. Choose Available Time Slot
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(activeTrainer?.availableSlots || []).map((slot) => {
                  const selected = timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`flex items-center gap-2 px-3.5 py-2.5 rounded-lg border text-xs font-mono-num transition-colors ${
                        selected
                          ? 'border-[#FF7626] bg-[#FF7626]/15 text-[#FF9A45] font-semibold'
                          : 'border-[#343434] bg-[#101010] text-[#B5B5B5] hover:text-white'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>{slot}</span>
                    </button>
                  );
                })}
              </div>
              {errors.timeSlot && <p className="text-xs text-red-400 mt-1">{errors.timeSlot}</p>}
            </div>

            <div className="pt-2 border-t border-[#343434] space-y-4">
              <p className="text-xs font-medium text-[#B5B5B5]">5. Your Contact Details</p>

              <div>
                <label htmlFor="bk-name" className="block text-xs text-[#B5B5B5] mb-1.5">
                  Full Name
                </label>
                <input
                  id="bk-name"
                  type="text"
                  value={memberName}
                  onChange={(e) => setMemberName(e.target.value)}
                  placeholder="e.g., Arjun Venkat"
                  className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                />
                {errors.memberName && <p className="text-xs text-red-400 mt-1">{errors.memberName}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bk-email" className="block text-xs text-[#B5B5B5] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="bk-email"
                    type="email"
                    value={memberEmail}
                    onChange={(e) => setMemberEmail(e.target.value)}
                    placeholder="name@example.in"
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                  />
                  {errors.memberEmail && (
                    <p className="text-xs text-red-400 mt-1">{errors.memberEmail}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="bk-phone" className="block text-xs text-[#B5B5B5] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="bk-phone"
                    type="tel"
                    value={memberPhone}
                    onChange={(e) => setMemberPhone(e.target.value)}
                    placeholder="+91 98400 00000"
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                  />
                  {errors.memberPhone && (
                    <p className="text-xs text-red-400 mt-1">{errors.memberPhone}</p>
                  )}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#FF7626] text-[#101010] font-semibold text-sm hover:bg-[#FF9A45] transition-colors"
            >
              <span>Book Session</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Dynamic Visual Preview of Selected Program & Coach */}
          <aside className="lg:col-span-5 flex flex-col gap-6">
            {activeProgram && (
              <div className="rounded-2xl border border-[#343434] bg-[#222222] overflow-hidden flex-1 flex flex-col">
                <div className="aspect-[16/10] overflow-hidden relative">
                  <SafeImage
                    src={activeProgram.image}
                    alt={activeProgram.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-transparent" />
                </div>
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#FF9A45] font-medium">Selected Training Track</p>
                    <h2 className="font-display text-3xl font-bold uppercase text-white mt-1">
                      {activeProgram.name}
                    </h2>
                    <p className="text-sm text-[#B5B5B5] mt-2 leading-relaxed">
                      {activeProgram.shortDescription}
                    </p>
                  </div>

                  {activeTrainer && (
                    <div className="pt-4 border-t border-[#343434] flex items-center gap-3.5">
                      <div className="w-14 h-16 rounded-lg overflow-hidden border border-[#343434] shrink-0">
                        <SafeImage
                          src={activeTrainer.image}
                          alt={activeTrainer.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div>
                        <p className="text-xs text-[#B5B5B5]">Assigned Coach</p>
                        <p className="text-base font-semibold text-white">{activeTrainer.name}</p>
                        <p className="text-xs text-[#FF9A45]">{activeTrainer.specialization}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
