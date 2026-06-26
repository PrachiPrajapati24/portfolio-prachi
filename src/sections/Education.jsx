import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import { education } from '../data/education';

// Stagger variants for the timeline list
const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.25, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 70, damping: 15 },
  },
};

export default function Education() {
  return (
    <section id="education" className="relative overflow-hidden py-24">
      {/* Background Glow */}
      <div className="absolute left-0 bottom-0 h-96 w-96 rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeading
          label="Education"
          title="Academic Journey"
          description="My educational foundation in computer applications and software development."
        />

        <div className="relative mt-16 pl-0 md:pl-10">
          {/* Animated Scroll-Drawing Vertical Line */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: 'calc(100% - 24px)' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute left-5 top-4 hidden w-0.5 bg-gradient-to-b from-accent via-accent-light/50 to-transparent md:block origin-top"
          />

          {/* Timeline Cards Container */}
          <motion.div
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-12"
          >
            {education.map((item) => (
              <motion.div
                key={item.degree}
                variants={itemVariants}
                className="group relative flex gap-8 md:pl-10"
              >
                {/* Glowing Node Icon */}
                <div 
                  className="absolute left-0 top-3 hidden h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-surface-elevated text-accent-light shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-all duration-500 group-hover:scale-110 group-hover:bg-accent group-hover:text-white group-hover:border-accent group-hover:shadow-[0_0_20px_rgba(124,108,240,0.4)] md:flex"
                >
                  <FaGraduationCap size={18} className="transition-transform duration-500 group-hover:rotate-12" />
                </div>

                {/* Glass Card */}
                <div 
                  className="relative flex-1 rounded-3xl border border-white/5 bg-surface-elevated/20 p-6 sm:p-8 backdrop-blur-xl transition-all duration-500 hover:border-white/15 hover:shadow-[0_15px_35px_rgba(0,0,0,0.3)] hover:bg-surface-elevated/30"
                >
                  {/* Subtle Accent Glow on Hover */}
                  <div className="absolute top-0 right-0 h-24 w-24 rounded-bl-full bg-gradient-to-bl from-accent/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-white leading-snug group-hover:text-accent-light transition-colors duration-300">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-gray-400">{item.institution}</p>
                    </div>
                    
                    {/* Period and Status Pill */}
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <span className="rounded-full bg-accent/10 border border-accent/20 px-3 py-1 text-xs font-semibold tracking-wide text-accent-light shadow-sm">
                        {item.status}
                      </span>
                      <span className="text-xs text-gray-500 font-semibold">{item.period}</span>
                    </div>
                  </div>
                  
                  <p className="text-sm leading-relaxed text-gray-400 border-t border-white/5 pt-4">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
