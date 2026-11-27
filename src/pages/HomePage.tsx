import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  CalendarClock,
  Check,
  Clock,
  Dumbbell,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ClubLocationMap } from '../components/ClubLocationMap';
import { SafeImage } from '../components/SafeImage';
import { useFitora } from '../context/FitoraContext';
import { CLUB_IMAGES, MEMBER_TESTIMONIALS } from '../data/fitoraData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const HIGHLIGHTS = [
  {
    icon: Dumbbell,
    title: 'Modern Equipment',
    detail: 'International-grade calibrated racks & turf',
  },
  {
    icon: Award,
    title: 'Expert Trainers',
    detail: 'Certified strength, mobility & HIIT coaches',
  },
  {
    icon: CalendarClock,
    title: 'Flexible Plans',
    detail: 'Monthly, quarterly & annual options',
  },
  {
    icon: MapPin,
    title: 'Prime Location',
    detail: 'Anna Nagar East, Chennai',
  },
];

const EXPERIENCE_PILLARS = [
  'Spacious & modern workout zones across strength, cardio, and turf',
  'Dedicated 1-on-1 personal training and posture screening',
  'Practical South Indian & modern macro diet guidance',
  'Hospital-grade hygiene, sanitized lockers, and ventilated bays',
  'Supportive neighborhood training community in Anna Nagar',
];

const CLUB_STATS = [
  { value: '500+', label: 'Active Members' },
  { value: '20+', label: 'Certified Trainers' },
  { value: '10+', label: 'Training Programs' },
  { value: '4.9', label: 'Member Rating', showStar: true },
];

export function HomePage() {
  useDocumentTitle(
    'FITORA – Fitness Club | Anna Nagar, Chennai',
    'Train, transform, and achieve at FITORA Fitness Club in Anna Nagar, Chennai. Strength, cardio, yoga, HIIT, and personal coaching.'
  );

  const { programs } = useFitora();

  return (
    <div className="bg-[#101010] text-white">
      {/* Hero Section */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden border-b border-[#343434]">
        <div className="absolute inset-0">
          <SafeImage
            src={CLUB_IMAGES.hero}
            alt="Athlete training inside FITORA Fitness Club in Anna Nagar, Chennai"
            eager
            className="w-full h-full object-cover object-center lg:object-[72%_25%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101010] via-[#101010]/88 to-[#101010]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-[#101010]/60" />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 right-1/4 w-[420px] h-[420px] rounded-full bg-[#FF7626]/15 blur-[130px] pointer-events-none"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-16 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-sm font-medium tracking-wide text-[#FF9A45] mb-4">
              Fitness Club · Anna Nagar, Chennai
            </p>

            <h1 className="font-display font-extrabold uppercase tracking-tight leading-[0.94] text-[clamp(3.25rem,6.5vw,5.25rem)] text-white mb-6">
              <span className="block">TRAIN</span>
              <span className="block">TRANSFORM</span>
              <span className="block text-[#FF7626]">ACHIEVE.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#B5B5B5] leading-relaxed max-w-xl mb-8">
              State-of-the-art equipment, expert trainers and personalized programs to help you
              become your best self.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/book"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#FF7626] text-[#101010] font-semibold text-sm sm:text-base hover:bg-[#FF9A45] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start Your Fitness Journey</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/membership"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-[#343434] bg-[#191919]/85 text-white font-semibold text-sm sm:text-base hover:border-[#FF7626] transition-colors whitespace-nowrap shrink-0"
              >
                View Memberships
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gym Highlights Strip */}
      <section className="bg-[#191919] border-b border-[#343434]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 lg:border-r lg:last:border-r-0 lg:border-[#343434] lg:pr-6"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#222222] border border-[#343434] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#FF7626]" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#B5B5B5] mt-0.5">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Fitness Programs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
              Our Fitness Programs
            </h2>
            <p className="text-sm sm:text-base text-[#B5B5B5] mt-1.5">
              Choose a structured discipline built around your training goals.
            </p>
          </div>
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF7626] hover:text-[#FF9A45] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore All Programs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, idx) => (
            <motion.article
              key={program.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.2) }}
              className="group rounded-xl border border-[#343434] bg-[#222222] overflow-hidden flex flex-col hover:border-[#FF7626]/70 transition-colors"
            >
              <Link to={`/programs/${program.slug}`} className="block relative aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={program.image}
                  alt={`${program.name} session at FITORA`}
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
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                    {program.name}
                  </h3>
                  <p className="text-sm text-[#B5B5B5] mt-1.5 leading-relaxed">
                    {program.shortDescription}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#343434]/80 flex items-center justify-between">
                  <Link
                    to={`/programs/${program.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#FF7626] transition-colors"
                  >
                    <span>View Details</span>
                  </Link>
                  <Link
                    to={`/programs/${program.slug}`}
                    aria-label={`View ${program.name} details`}
                    className="w-9 h-9 rounded-full bg-[#FF7626] text-[#101010] flex items-center justify-center group-hover:bg-[#FF9A45] transition-colors shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* About FITORA + Statistics Bar */}
      <section className="bg-[#191919] border-y border-[#343434] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#343434] bg-[#222222] min-h-[300px]">
              <SafeImage
                src={CLUB_IMAGES.aboutInterior}
                alt="FITORA Anna Nagar gym floor with Olympic racks and dumbbell bays"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-sm font-medium text-[#FF9A45] mb-2">
                  Anna Nagar East · Chennai
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                  The FITORA Experience
                </h2>
                <p className="text-base text-[#B5B5B5] mt-3 leading-relaxed">
                  Designed for focus, consistency, and measurable progression. Our flagship club on
                  2nd Avenue brings international strength hardware together with attentive coaching.
                </p>
              </div>

              <ul className="space-y-3">
                {EXPERIENCE_PILLARS.map((pillar) => (
                  <li key={pillar} className="flex items-start gap-3 text-sm sm:text-base text-white">
                    <span className="w-5 h-5 rounded-full bg-[#FF7626]/20 text-[#FF7626] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FF7626] text-[#101010] font-semibold text-sm hover:bg-[#FF9A45] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>About Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/trainers"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#343434] bg-[#222222] text-white font-semibold text-sm hover:border-[#FF7626] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Meet the Coaches</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Club Statistics Row */}
          <div className="mt-12 rounded-xl border border-[#343434] bg-[#222222] p-6 sm:p-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {CLUB_STATS.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#FF7626] tabular-nums inline-flex items-center justify-center gap-1.5">
                    <span>{stat.value}</span>
                    {stat.showStar && <Star className="w-7 h-7 fill-[#FF7626] text-[#FF7626]" />}
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-[#B5B5B5]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Member Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#FF9A45] mb-2">
            Member Transformations
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
            Built Around Real Consistency
          </h2>
          <p className="text-sm sm:text-base text-[#B5B5B5] mt-2">
            Real member journeys showing how structured training blocks translate into everyday
            strength and stamina.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MEMBER_TESTIMONIALS.map((story) => (
            <article
              key={story.id}
              className="rounded-xl border border-[#343434] bg-[#222222] p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <p className="text-xs text-[#B5B5B5]">
                  <span>Verified Member</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span className="text-[#FF9A45]">{story.program}</span>
                </p>
                <div className="space-y-2.5 text-sm leading-relaxed text-[#B5B5B5]">
                  <p>
                    <strong className="text-white font-semibold">Starting point:</strong>{' '}
                    {story.before}
                  </p>
                  <p>
                    <strong className="text-white font-semibold">Training shift:</strong>{' '}
                    {story.change}
                  </p>
                  <p>
                    <strong className="text-[#FF9A45] font-semibold">Outcome:</strong>{' '}
                    <span className="text-white">{story.outcome}</span>
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#343434]">
                <p className="text-sm font-semibold text-white">{story.name}</p>
                <p className="text-xs text-[#B5B5B5] mt-0.5">{story.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Visit Us Map Section */}
      <section className="bg-[#141414] border-t border-[#343434] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-medium text-[#FF9A45]">Anna Nagar East · Chennai</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
              Visit Our Flagship Club
            </h2>
            <p className="text-sm sm:text-base text-[#B5B5B5] leading-relaxed">
              400 meters from Anna Nagar Tower Metro Station with dedicated basement parking and
              early-morning floor access starting at 05:30 AM.
            </p>
            <div className="space-y-2.5 text-sm text-white pt-2">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF7626] shrink-0" />
                <span>Plot 42, 2nd Avenue, Anna Nagar East, Chennai 600102</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FF7626] shrink-0" />
                <span className="font-mono-num">+91 44 2626 4800</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#FF7626] shrink-0" />
                <span>Mon–Sat: 05:30 AM – 10:30 PM · Sun: 07:00 AM – 08:00 PM</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ClubLocationMap heightClass="h-[320px]" />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-[#343434] bg-[#191919] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FF7626]/10 via-transparent to-[#FF7626]/10 pointer-events-none"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center space-y-6">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
            Your Transformation Starts Today.
          </h2>
          <p className="text-base text-[#B5B5B5] max-w-xl mx-auto">
            Explore flexible memberships or book an onboarding session with a coach at FITORA Anna
            Nagar.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/membership"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#FF7626] text-[#101010] font-semibold text-base hover:bg-[#FF9A45] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Join FITORA</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-[#343434] bg-[#222222] text-white font-semibold text-base hover:border-[#FF7626] transition-colors whitespace-nowrap shrink-0"
            >
              Visit Anna Nagar Club
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
