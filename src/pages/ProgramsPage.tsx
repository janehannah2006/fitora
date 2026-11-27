import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useFitora } from '../context/FitoraContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ProgramCategory } from '../types/fitora';

const CATEGORIES: Array<'All' | ProgramCategory> = [
  'All',
  'Strength',
  'Cardio',
  'Yoga',
  'HIIT',
  'Weight Loss',
  'Personal Training',
];

export function ProgramsPage() {
  useDocumentTitle(
    'Fitness Programs | FITORA – Anna Nagar, Chennai',
    'Explore Strength Training, Cardio Fitness, Yoga & Mobility, HIIT, Weight Loss, and Personal Training programs at FITORA.'
  );

  const { programs } = useFitora();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProgramCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPrograms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return programs.filter((p) => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.difficulty.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [programs, selectedCategory, searchQuery]);

  return (
    <div className="pt-20 md:pt-24 pb-20 bg-[#101010] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#343434] pb-8 mb-8">
          <p className="text-xs text-[#B5B5B5] mb-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-[#FF9A45]">Programs</span>
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
            Fitness Programs
          </h1>
          <p className="text-base text-[#B5B5B5] mt-2 max-w-2xl">
            Goal-based training tracks engineered for strength, endurance, mobility, and body
            recomposition.
          </p>
        </div>

        {/* Filter Bar & Live Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#191919] border border-[#343434]"
            role="tablist"
            aria-label="Program category filters"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FF7626] text-[#101010] font-semibold'
                      : 'text-[#B5B5B5] hover:text-white hover:bg-[#222222]'
                  }`}
                >
                  {category === 'All' ? 'All Programs' : category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-[#B5B5B5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search programs or difficulty..."
              aria-label="Search fitness programs"
              className="w-full rounded-xl border border-[#343434] bg-[#191919] pl-10 pr-4 py-2.5 text-sm text-white placeholder-[#B5B5B5]/60 focus:border-[#FF7626] focus:outline-none"
            />
          </div>
        </div>

        {/* Programs Grid */}
        {filteredPrograms.length === 0 ? (
          <div className="rounded-xl border border-[#343434] bg-[#191919] p-12 text-center space-y-3">
            <p className="text-lg font-semibold text-white">No matching programs found</p>
            <p className="text-sm text-[#B5B5B5]">
              Try clearing your search query or switching back to All Programs.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-2 px-5 py-2.5 rounded-lg bg-[#FF7626] text-sm font-semibold text-[#101010] hover:bg-[#FF9A45]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrograms.map((program) => (
              <article
                key={program.id}
                className="group rounded-xl border border-[#343434] bg-[#222222] overflow-hidden flex flex-col hover:border-[#FF7626]/70 transition-colors"
              >
                <Link to={`/programs/${program.slug}`} className="block relative aspect-[4/3] overflow-hidden">
                  <SafeImage
                    src={program.image}
                    alt={`${program.name} training at FITORA`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/85 via-transparent to-transparent" />
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#B5B5B5] mb-1.5">
                      <span>{program.category}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span className="font-mono-num">{program.duration}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{program.difficulty}</span>
                    </p>
                    <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                      {program.name}
                    </h2>
                    <p className="text-sm text-[#B5B5B5] mt-1.5 leading-relaxed">
                      {program.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#343434] flex items-center justify-between gap-3">
                    <Link
                      to={`/programs/${program.slug}`}
                      className="text-sm font-semibold text-white hover:text-[#FF7626] transition-colors"
                    >
                      Program Details
                    </Link>
                    <Link
                      to={`/book?program=${program.slug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF7626] text-[#101010] text-xs font-semibold hover:bg-[#FF9A45] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Book Session</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
