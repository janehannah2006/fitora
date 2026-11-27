import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useFitora } from '../context/FitoraContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function TrainersPage() {
  useDocumentTitle(
    'Meet Our Trainers | FITORA – Anna Nagar, Chennai',
    'Connect with certified FITORA coaches specializing in strength, yoga & mobility, HIIT conditioning, and sustainable weight loss.'
  );

  const { trainers } = useFitora();

  return (
    <div className="pt-20 md:pt-24 pb-20 bg-[#101010] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#343434] pb-8 mb-10">
          <p className="text-xs text-[#B5B5B5] mb-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-[#FF9A45]">Trainers</span>
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
            Meet Our Trainers
          </h1>
          <p className="text-base text-[#B5B5B5] mt-2 max-w-2xl">
            Certified specialists in strength, conditioning, mobility, and body recomposition
            coaching at our Anna Nagar club.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer) => (
            <article
              key={trainer.id}
              className="group rounded-xl border border-[#343434] bg-[#222222] overflow-hidden flex flex-col hover:border-[#FF7626]/70 transition-colors"
            >
              <Link to={`/trainers/${trainer.slug}`} className="block relative aspect-[3/4] overflow-hidden bg-[#191919]">
                <SafeImage
                  src={trainer.image}
                  alt={`${trainer.name} – ${trainer.specialization}`}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/85 via-transparent to-transparent" />
              </Link>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#B5B5B5] mb-1">
                    <span className="font-mono-num">{trainer.experienceYears} yrs exp</span>
                    <span className="inline-flex items-center gap-1 font-mono-num text-white">
                      <Star className="w-3.5 h-3.5 fill-[#FF7626] text-[#FF7626]" />
                      <span>{trainer.rating.toFixed(1)}</span>
                      <span className="text-[#B5B5B5]">({trainer.sessionCountLabel})</span>
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                    {trainer.name}
                  </h2>
                  <p className="text-xs font-medium text-[#FF9A45] mt-0.5">
                    {trainer.specialization}
                  </p>
                  <p className="text-sm text-[#B5B5B5] mt-2.5 leading-relaxed">
                    {trainer.shortBio}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#343434] grid grid-cols-2 gap-2.5">
                  <Link
                    to={`/trainers/${trainer.slug}`}
                    className="inline-flex items-center justify-center py-2 px-3 rounded-lg border border-[#343434] bg-[#191919] text-xs font-semibold text-white hover:border-[#FF7626] transition-colors whitespace-nowrap"
                  >
                    View Profile
                  </Link>
                  <Link
                    to={`/book?trainer=${trainer.slug}`}
                    className="inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-[#FF7626] text-xs font-semibold text-[#101010] hover:bg-[#FF9A45] transition-colors whitespace-nowrap"
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
