import { ArrowLeft, ArrowRight, Calendar, Check, Clock, Flame, Gauge } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useFitora } from '../context/FitoraContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ProgramDetailPage() {
  const { slug } = useParams();
  const { programs, trainers } = useFitora();
  const program = programs.find((p) => p.slug === slug);

  useDocumentTitle(
    program ? `${program.name} | FITORA Fitness Club` : 'Program Not Found | FITORA',
    program?.shortDescription
  );

  if (!program) {
    return (
      <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 text-center space-y-4">
        <h1 className="font-display text-4xl font-bold uppercase text-white">Program Not Found</h1>
        <p className="text-[#B5B5B5]">The requested training program could not be located.</p>
        <Link
          to="/programs"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FF7626] text-[#101010] font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Programs</span>
        </Link>
      </div>
    );
  }

  const leadTrainer = trainers.find((t) => t.id === program.leadTrainerId) || trainers[0];

  return (
    <div className="pt-20 md:pt-24 pb-20 bg-[#101010] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs text-[#B5B5B5] mb-6">
          <Link to="/" className="hover:text-white">Home</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link to="/programs" className="hover:text-white">Programs</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-[#FF9A45]">{program.name}</span>
        </p>

        {/* Split Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#343434] bg-[#222222] min-h-[300px]">
            <SafeImage
              src={program.image}
              alt={`${program.name} program at FITORA`}
              eager
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#343434] bg-[#191919] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#FF9A45] mb-2">{program.category}</p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
                {program.name}
              </h1>
              <p className="text-sm sm:text-base text-[#B5B5B5] mt-4 leading-relaxed">
                {program.fullDescription}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 py-4 border-y border-[#343434]">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#B5B5B5]">
                  <Gauge className="w-3.5 h-3.5 text-[#FF7626]" />
                  <span>Level</span>
                </div>
                <p className="text-sm font-semibold text-white mt-1">{program.difficulty}</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#B5B5B5]">
                  <Clock className="w-3.5 h-3.5 text-[#FF7626]" />
                  <span>Duration</span>
                </div>
                <p className="text-sm font-semibold text-white mt-1 font-mono-num">{program.duration}</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#B5B5B5]">
                  <Flame className="w-3.5 h-3.5 text-[#FF7626]" />
                  <span>Output</span>
                </div>
                <p className="text-sm font-semibold text-white mt-1 font-mono-num">{program.caloriesEstimate}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to={`/book?program=${program.slug}&trainer=${leadTrainer?.slug || ''}`}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FF7626] text-[#101010] font-semibold text-sm hover:bg-[#FF9A45] transition-colors whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Session</span>
              </Link>
              <Link
                to="/membership"
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-[#343434] bg-[#222222] text-white font-semibold text-sm hover:border-[#FF7626] transition-colors whitespace-nowrap"
              >
                View Plans
              </Link>
            </div>
          </div>
        </div>

        {/* Benefits + Schedule + Lead Coach */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-8">
            <section className="rounded-xl border border-[#343434] bg-[#222222] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
                Key Training Benefits
              </h2>
              <ul className="space-y-3">
                {program.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm sm:text-base text-[#B5B5B5]">
                    <span className="w-5 h-5 rounded-full bg-[#FF7626]/20 text-[#FF7626] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-white">{benefit}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-[#343434] bg-[#222222] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
                Weekly Club Schedule
              </h2>
              <div className="divide-y divide-[#343434]">
                {program.weeklySchedule.map((slot) => (
                  <div
                    key={`${slot.day}-${slot.time}`}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{slot.day}</p>
                      <p className="text-xs text-[#B5B5B5] mt-0.5">{slot.focus}</p>
                    </div>
                    <p className="text-sm font-mono-num text-[#FF9A45] whitespace-nowrap">{slot.time}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {leadTrainer && (
            <aside className="lg:col-span-5">
              <div className="rounded-xl border border-[#343434] bg-[#191919] p-6 sm:p-8 space-y-5">
                <p className="text-xs font-medium text-[#FF9A45]">Lead Program Coach</p>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-24 rounded-lg overflow-hidden border border-[#343434] shrink-0">
                    <SafeImage
                      src={leadTrainer.image}
                      alt={leadTrainer.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold uppercase text-white">
                      {leadTrainer.name}
                    </h2>
                    <p className="text-sm text-[#FF9A45]">{leadTrainer.specialization}</p>
                    <p className="text-xs text-[#B5B5B5] mt-1 font-mono-num">
                      {leadTrainer.experienceYears} Years Experience · {leadTrainer.rating} Rating
                    </p>
                  </div>
                </div>
                <p className="text-sm text-[#B5B5B5] leading-relaxed">{leadTrainer.shortBio}</p>
                <Link
                  to={`/trainers/${leadTrainer.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FF7626] transition-colors"
                >
                  <span>View Coach Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
