import { useState } from 'react';
import { Calendar, MessageSquare, X, CheckCircle2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useFitora } from '../context/FitoraContext';

export function FloatingAction() {
  const { pathname } = useLocation();
  const { submitEnquiry } = useFitora();
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Club Tour & Membership');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (pathname.startsWith('/dashboard') || pathname.startsWith('/admin')) {
    return null;
  }

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 7) {
      setError('Please enter your name and a valid contact number.');
      return;
    }
    setError('');
    submitEnquiry({
      name: name.trim(),
      email: 'frontdesk@fitoraclub.in',
      phone: phone.trim(),
      topic,
      message: 'Callback request from Anna Nagar front desk drawer.',
    });
    setSubmitted(true);
    setName('');
    setPhone('');
  };

  return (
    <>
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setEnquiryOpen(true);
          }}
          className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-[#343434] bg-[#191919]/95 backdrop-blur-md text-xs font-semibold text-white hover:border-[#FF7626] transition-colors shadow-lg whitespace-nowrap shrink-0"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#FF7626]" />
          <span>Quick Enquiry</span>
        </button>

        {pathname !== '/book' && (
          <Link
            to="/book"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FF7626] text-xs font-semibold text-[#101010] hover:bg-[#FF9A45] transition-colors shadow-lg whitespace-nowrap shrink-0"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Session</span>
          </Link>
        )}
      </div>

      {enquiryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-enquiry-title"
        >
          <div className="w-full max-w-md rounded-xl border border-[#343434] bg-[#191919] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 id="quick-enquiry-title" className="font-display text-2xl font-bold uppercase text-white">
                Anna Nagar Front Desk Enquiry
              </h2>
              <button
                type="button"
                onClick={() => setEnquiryOpen(false)}
                className="w-9 h-9 rounded-lg border border-[#343434] flex items-center justify-center text-[#B5B5B5] hover:text-white"
                aria-label="Close enquiry drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#FF7626] mx-auto" />
                <p className="text-base font-semibold text-white">Enquiry Received</p>
                <p className="text-sm text-[#B5B5B5]">
                  Our Anna Nagar front desk team will reach out shortly to confirm your visit slot.
                </p>
                <button
                  type="button"
                  onClick={() => setEnquiryOpen(false)}
                  className="mt-2 px-5 py-2.5 rounded-lg bg-[#FF7626] text-sm font-semibold text-[#101010] hover:bg-[#FF9A45]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-4">
                <p className="text-xs text-[#B5B5B5]">
                  Request a callback or club tour at our Anna Nagar East facility.
                </p>
                {error && (
                  <p className="text-xs text-red-400 bg-red-950/40 border border-red-800/60 rounded-lg px-3 py-2">
                    {error}
                  </p>
                )}
                <div>
                  <label className="block text-xs font-medium text-[#B5B5B5] mb-1.5" htmlFor="qe-name">
                    Full Name
                  </label>
                  <input
                    id="qe-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Kavya Balasubramanian"
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white placeholder-[#B5B5B5]/50 focus:border-[#FF7626] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#B5B5B5] mb-1.5" htmlFor="qe-phone">
                    Phone Number
                  </label>
                  <input
                    id="qe-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98400 00000"
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white placeholder-[#B5B5B5]/50 focus:border-[#FF7626] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#B5B5B5] mb-1.5" htmlFor="qe-topic">
                    Interest Area
                  </label>
                  <select
                    id="qe-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                  >
                    <option>Club Tour & Membership</option>
                    <option>1-on-1 Personal Training</option>
                    <option>Group HIIT & Conditioning</option>
                    <option>Yoga & Mobility</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#FF7626] text-sm font-semibold text-[#101010] hover:bg-[#FF9A45] transition-colors"
                >
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
