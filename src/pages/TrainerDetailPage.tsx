import { ArrowLeft, Award, Calendar, Check, Clock, Star } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useFitora } from '../context/FitoraContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function TrainerDetailPage() {
  const { slug } = useParams();
  const { trainers, programs } = useFitora();
  const trainer = trainers.find((t) => t.slug === slug);

  useDocumentTitle(
    trainer ? `${trainer.name} – ${trainer.specialization} | FITORA` : 'Trainer Not Found | FITORA',
    trainer?.shortBio
  );

  if (!trainer) {
    return (
      <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 text-center space-y-4">
        <h1 className="font-display text-4xl font-bold uppercase text-white">Trainer Not Found</h1>
        <Link
          to="/trainers"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FF7626] text-[#101010] font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Trainers</span>
        </Link>
      </div>
    );
  }

  const trainerPrograms = programs.filter((p) => trainer.programSlugs.includes(p.slug));

  return (
    <div className="pt-20 md:pt-24 pb-20 bg-[#101010] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs text-[#B5B5B5] mb-6">
          <Link to="/" className="hover:text-white">Home</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link to="/trainers" className="hover:text-white">Trainers</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-[#FF9A45]">{trainer.name}</span>
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-4 rounded-xl overflow-hidden border border-[#343434] bg-[#191919] min-h-[360px]">
            <SafeImage
              src={trainer.image}
              alt={`${trainer.name} portrait`}
              eager
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="lg:col-span-8 rounded-xl border border-[#343434] bg-[#191919] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#B5B5B5] mb-2">
                <span className="text-[#FF9A45] font-medium">{trainer.specialization}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">{trainer.experienceYears} Years Experience</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-white font-mono-num">
                  <Star className="w-3.5 h-3.5 fill-[#FF7626] text-[#FF7626]" />
                  {trainer.rating.toFixed(1)} ({trainer.sessionCountLabel})
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
                {trainer.name}
              </h1>
              <p className="text-base text-[#B5B5B5] mt-4 leading-relaxed">{trainer.fullBio}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#343434]">
              <div>
                <h2 className="font-display text-xl font-bold uppercase text-white mb-3">
                  Coaching Expertise
                </h2>
                <ul className="space-y-2.5">
                  {trainer.expertise.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#B5B5B5]">
                      <Check className="w-4 h-4 text-[#FF7626] shrink-0 mt-0.5" />
                      <span className="text-white">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold uppercase text-white mb-3">
                  Certifications & Credentials
                </h2>
                <ul className="space-y-2.5">
                  {trainer.certifications.map((cert) => (
                    <li key={cert} className="flex items-start gap-2.5 text-sm text-[#B5B5B5]">
                      <Award className="w-4 h-4 text-[#FF9A45] shrink-0 mt-0.5" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[#343434] space-y-4">
              <div>
                <h2 className="font-display text-xl font-bold uppercase text-white mb-2.5">
                  Available Daily Time Slots
                </h2>
                <div className="flex flex-wrap gap-2">
                  {trainer.availableSlots.map((slot) => (
                    <Link
                      key={slot}
                      to={`/book?trainer=${trainer.slug}&slot=${encodeURIComponent(slot)}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#343434] bg-[#222222] text-xs font-mono-num text-white hover:border-[#FF7626] transition-colors"
                    >
                      <Clock className="w-3.5 h-3.5 text-[#FF7626]" />
                      <span>{slot}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                {trainerPrograms.length > 0 && (
                  <p className="text-xs text-[#B5B5B5]">
                    Coaches:{' '}
                    {trainerPrograms.map((p, i) => (
                      <span key={p.id}>
                        {i > 0 && ', '}
                        <Link to={`/programs/${p.slug}`} className="text-white hover:text-[#FF7626] underline underline-offset-2">
                          {p.name}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}

                <Link
                  to={`/book?trainer=${trainer.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FF7626] text-[#101010] font-semibold text-sm hover:bg-[#FF9A45] transition-colors whitespace-nowrap shrink-0"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Session with {trainer.name}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
