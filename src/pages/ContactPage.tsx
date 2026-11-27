import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ClubLocationMap } from '../components/ClubLocationMap';
import { useFitora } from '../context/FitoraContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ContactPage() {
  useDocumentTitle(
    'Contact FITORA | Anna Nagar, Chennai',
    'Get in touch with FITORA Fitness Club in Anna Nagar East, Chennai. View opening hours, interactive location map, and submit an enquiry.'
  );

  const { submitEnquiry } = useFitora();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Membership Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 8) {
      setError('Please include a brief message (at least 8 characters).');
      return;
    }
    setError('');
    submitEnquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || 'Not provided',
      topic,
      message: message.trim(),
    });
    setSent(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="pt-20 md:pt-24 pb-20 bg-[#101010] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#343434] pb-8 mb-10">
          <p className="text-xs text-[#B5B5B5] mb-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-[#FF9A45]">Contact</span>
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
            Contact Anna Nagar Club
          </h1>
          <p className="text-base text-[#B5B5B5] mt-2 max-w-2xl">
            Visit our flagship facility in Anna Nagar East or send a message to our coaching and
            membership desk.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details + Interactive Google Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#343434] bg-[#191919] p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                Club Information
              </h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#FF7626] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Address</p>
                    <p className="text-[#B5B5B5]">
                      Plot 42, 2nd Avenue, Anna Nagar East, Chennai, Tamil Nadu 600102
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#FF7626] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Reception Phone</p>
                    <p className="font-mono-num text-[#B5B5B5]">+91 44 2626 4800</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#FF7626] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Concierge Email</p>
                    <p className="text-[#B5B5B5]">concierge@fitoraclub.in</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#FF7626] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Opening Hours</p>
                    <p className="text-[#B5B5B5]">Monday – Saturday: 05:30 AM – 10:30 PM</p>
                    <p className="text-[#B5B5B5]">Sunday: 07:00 AM – 08:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <ClubLocationMap heightClass="h-[340px]" />
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[#343434] bg-[#191919] p-6 sm:p-8">
            <h2 className="font-display text-3xl font-bold uppercase text-white mb-2">
              Send an Enquiry
            </h2>
            <p className="text-sm text-[#B5B5B5] mb-6">
              Have a question about memberships, personal coaching, or corporate plans? Write to
              our Anna Nagar front desk.
            </p>

            {sent ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#FF7626] mx-auto" />
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  Message Received
                </h3>
                <p className="text-sm text-[#B5B5B5] max-w-md mx-auto">
                  Thank you for reaching out to FITORA. Our Anna Nagar front desk team will reply
                  within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="px-5 py-2.5 rounded-lg bg-[#FF7626] text-[#101010] text-sm font-semibold hover:bg-[#FF9A45]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {error && (
                  <div className="rounded-lg border border-red-800/70 bg-red-950/40 px-4 py-3 text-sm text-red-300">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ct-name" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-email" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="ct-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.in"
                      className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ct-phone" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      id="ct-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98400 00000"
                      className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-topic" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
                      Topic
                    </label>
                    <select
                      id="ct-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                    >
                      <option>Membership Enquiry</option>
                      <option>Personal Training Consultation</option>
                      <option>Corporate Wellness</option>
                      <option>Facility Feedback</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="ct-msg" className="block text-xs font-medium text-[#B5B5B5] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="ct-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your training goals or questions..."
                    className="w-full rounded-lg border border-[#343434] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF7626] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF7626] text-[#101010] font-semibold text-sm hover:bg-[#FF9A45] transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
