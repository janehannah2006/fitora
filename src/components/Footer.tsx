import { Link } from 'react-router-dom';
import { Instagram, Youtube, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import { FitoraLogo } from './FitoraLogo';

export function Footer() {
  return (
    <footer className="bg-[#101010] border-t border-[#343434] text-[#B5B5B5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <FitoraLogo />
            <p className="text-sm leading-relaxed text-[#B5B5B5]">
              FITORA is an athletic strength, conditioning, and recovery fitness club in Anna Nagar,
              Chennai built for measurable human performance.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FITORA Instagram"
                className="w-10 h-10 rounded-lg border border-[#343434] bg-[#191919] flex items-center justify-center text-[#B5B5B5] hover:text-[#FF7626] hover:border-[#FF7626] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FITORA YouTube"
                className="w-10 h-10 rounded-lg border border-[#343434] bg-[#191919] flex items-center justify-center text-[#B5B5B5] hover:text-[#FF7626] hover:border-[#FF7626] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FITORA LinkedIn"
                className="w-10 h-10 rounded-lg border border-[#343434] bg-[#191919] flex items-center justify-center text-[#B5B5B5] hover:text-[#FF7626] hover:border-[#FF7626] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold tracking-wide text-white uppercase mb-4">
              Club Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/programs" className="hover:text-white transition-colors">Fitness Programs</Link></li>
              <li><Link to="/trainers" className="hover:text-white transition-colors">Coaching Team</Link></li>
              <li><Link to="/membership" className="hover:text-white transition-colors">Membership Plans</Link></li>
              <li><Link to="/book" className="hover:text-white transition-colors">Book a Session</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About FITORA</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold tracking-wide text-white uppercase mb-4">
              Programs & Portal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/programs/strength-training" className="hover:text-white transition-colors">Strength Training</Link></li>
              <li><Link to="/programs/cardio-fitness" className="hover:text-white transition-colors">Cardio Fitness</Link></li>
              <li><Link to="/programs/yoga-mobility" className="hover:text-white transition-colors">Yoga & Mobility</Link></li>
              <li><Link to="/programs/hiit-conditioning" className="hover:text-white transition-colors">HIIT Conditioning</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Member Dashboard</Link></li>
              <li><Link to="/admin" className="hover:text-white transition-colors">Club Management</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold tracking-wide text-white uppercase mb-4">
              Anna Nagar Club
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF7626] shrink-0 mt-0.5" />
                <span>Plot 42, 2nd Avenue, Anna Nagar East, Chennai, Tamil Nadu 600102</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FF7626] shrink-0" />
                <span className="font-mono-num">+91 44 2626 4800</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF7626] shrink-0" />
                <span>concierge@fitoraclub.in</span>
              </li>
              <li className="text-xs text-[#B5B5B5]/80 pt-1">
                Mon–Sat: 05:30 AM – 10:30 PM · Sun: 07:00 AM – 08:00 PM
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#343434] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B5B5B5]/80">
          <p>© {new Date().getFullYear()} FITORA Fitness Club. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/contact" className="hover:text-white transition-colors">Contact Desk</Link>
            <Link to="/profile" className="hover:text-white transition-colors">Member Profile</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
