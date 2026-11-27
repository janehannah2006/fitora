import { ArrowRight, Check, Dumbbell, HeartPulse, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { CLUB_IMAGES } from '../data/fitoraData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const ZONES = [
  {
    icon: Dumbbell,
    title: 'Olympic Strength Floor',
    text: 'Six competition half-racks, calibrated plates, and knurled steel dumbbells up to 50 kg.',
  },
  {
    icon: HeartPulse,
    title: 'Turf & Metabolic Lab',
    text: '25-meter indoor sprint turf equipped with prowler sleds, battle ropes, and curved treadmills.',
  },
  {
    icon: ShieldCheck,
    title: 'Clean, Climate-Controlled Bays',
    text: 'HEPA-filtered ventilation, anti-bacterial floor sanitization, and private shower suites.',
  },
  {
    icon: Users,
    title: 'Supportive Coaching Culture',
    text: 'Structured small-group sessions and approachable coaches who track every milestone.',
  },
];

export function AboutPage() {
  useDocumentTitle(
    'About FITORA | Anna Nagar, Chennai',
    'Discover the training philosophy, zones, nutrition guidance, and facility architecture behind FITORA Fitness Club.'
  );

  return (
    <div className="pt-20 md:pt-24 pb-20 bg-[#101010] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs text-[#B5B5B5]">
              <Link to="/" className="hover:text-white">Home</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-[#FF9A45]">About FITORA</span>
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
              Built for Purposeful Training in Anna Nagar
            </h1>
            <p className="text-base text-[#B5B5B5] leading-relaxed">
              FITORA was conceptualized as a quiet, high-performance alternative to overcrowded
              commercial gyms in Chennai. Located on 2nd Avenue in Anna Nagar East, the club pairs
              dark architectural calm with uncompromising coaching standards.
            </p>
            <ul className="space-y-2.5 text-sm text-white">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#FF7626]" />
                <span>Separate strength, turf conditioning, and serene yoga & mobility studios</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#FF7626]" />
                <span>Practical nutrition planning tailored to everyday South Indian kitchens</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#FF7626]" />
                <span>Member portal tracking sessions, consistency, and strength progress</span>
              </li>
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/membership"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FF7626] text-[#101010] font-semibold text-sm hover:bg-[#FF9A45]"
              >
                <span>Explore Memberships</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/book"
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-[#343434] bg-[#191919] text-white font-semibold text-sm hover:border-[#FF7626]"
              >
                Book a Visit Session
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#343434] bg-[#222222] min-h-[320px]">
            <SafeImage
              src={CLUB_IMAGES.aboutInterior}
              alt="FITORA Anna Nagar interior floor"
              eager
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <section>
          <h2 className="font-display text-3xl font-bold uppercase text-white mb-8">
            Facility Architecture
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ZONES.map((zone) => {
              const Icon = zone.icon;
              return (
                <div
                  key={zone.title}
                  className="rounded-xl border border-[#343434] bg-[#222222] p-6 space-y-3"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#191919] border border-[#343434] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#FF7626]" />
                  </div>
                  <h3 className="font-display text-xl font-bold uppercase text-white">
                    {zone.title}
                  </h3>
                  <p className="text-sm text-[#B5B5B5] leading-relaxed">{zone.text}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
