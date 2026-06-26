import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaCopy, FaCheck } from 'react-icons/fa';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import SocialLinks from '../components/SocialLinks';
import { profile } from '../data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('https://formsubmit.co/ajax/72f7b67f4b188c2e2bf36c24e429cc28', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Message from ${formData.name}`
        })
      });

      const data = await response.json();
      
      if (response.ok && data.success === 'true') {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        // Reset button state after 3 seconds
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24">
      {/* Background Glow */}
      <div className="absolute right-0 bottom-0 h-[600px] w-[600px] rounded-full bg-accent/5 blur-[150px] pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeading
          label="Contact"
          title="Let's Connect"
          description="Have a project in mind, want to collaborate, or just want to say hi? I'd love to hear from you."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          {/* Left Column: Contact info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ type: 'spring', stiffness: 70, damping: 15 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="rounded-3xl border border-white/5 bg-surface-elevated/20 p-8 backdrop-blur-xl">
              <h3 className="text-2xl font-bold text-white mb-4">Contact Information</h3>
              <p className="text-sm leading-relaxed text-gray-400 mb-8">
                I'm open to internships, freelance projects, and full-time opportunities. Reach out and I'll get back to you!
              </p>

              <div className="space-y-6">
                {/* Email Address details */}
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-surface-card text-accent-light">
                    <FaEnvelope size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Email Me</p>
                    <a href={`mailto:${profile.email}`} className="text-sm font-semibold text-white hover:text-accent-light transition-colors">
                      {profile.email}
                    </a>
                  </div>
                </div>

                {/* Location details */}
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-surface-card text-accent-light">
                    <FaMapMarkerAlt size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Location</p>
                    <p className="text-sm font-semibold text-white">{profile.location}</p>
                  </div>
                </div>
              </div>

              {/* Copy Email Button */}
              <button
                onClick={handleCopyEmail}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10 hover:border-white/20 active:scale-95 animate-none"
              >
                {copied ? (
                  <>
                    <FaCheck size={14} className="text-green-500 animate-pulse" />
                    Copied to Clipboard!
                  </>
                ) : (
                  <>
                    <FaCopy size={14} className="text-accent-light" />
                    Copy Email Address
                  </>
                )}
              </button>
            </div>

            {/* Social Links Panel */}
            <div className="rounded-3xl border border-white/5 bg-surface-elevated/20 p-8 backdrop-blur-xl flex flex-col items-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">Follow Me</p>
              <SocialLinks iconSize={20} className="gap-4 [&>a]:h-12 [&>a]:w-12 [&>a]:rounded-2xl [&>a]:border-white/10 [&>a]:bg-surface-card [&>a]:transition-all hover:[&>a]:bg-accent hover:[&>a]:border-accent hover:[&>a]:text-white hover:[&>a]:scale-110" />
            </div>
          </motion.div>

          {/* Right Column: Premium Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ type: 'spring', stiffness: 70, damping: 15 }}
            className="lg:col-span-7"
          >
            <form 
              onSubmit={handleFormSubmit}
              className="rounded-3xl border border-white/5 bg-surface-elevated/20 p-8 sm:p-10 backdrop-blur-xl flex flex-col gap-6"
            >
              <h3 className="text-2xl font-bold text-white">Send a Message</h3>
              
              {/* Name Input */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="rounded-2xl border border-white/10 bg-surface-card px-5 py-4 text-sm text-white placeholder-gray-600 transition-all duration-300 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              {/* Email Input */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="johndoe@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="rounded-2xl border border-white/10 bg-surface-card px-5 py-4 text-sm text-white placeholder-gray-600 transition-all duration-300 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              {/* Message Input */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className="resize-none rounded-2xl border border-white/10 bg-surface-card px-5 py-4 text-sm text-white placeholder-gray-600 transition-all duration-300 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className={`group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl py-4 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] ${
                  status === 'success' 
                    ? 'bg-green-600 hover:shadow-[0_4px_25px_rgba(34,197,94,0.4)]'
                    : status === 'error'
                    ? 'bg-red-600 hover:shadow-[0_4px_25px_rgba(239,68,68,0.4)]'
                    : 'bg-accent hover:shadow-[0_4px_25px_rgba(124,108,240,0.4)]'
                }`}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full transition-transform duration-700 ease-out group-hover:translate-x-full" />
                {status === 'idle' && 'Send Message'}
                {status === 'sending' && 'Sending Message...'}
                {status === 'success' && (
                  <>
                    <FaCheck className="animate-bounce" />
                    Message Sent Successfully!
                  </>
                )}
                {status === 'error' && 'Failed to Send. Try Again.'}
              </button>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
