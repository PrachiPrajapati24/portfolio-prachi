import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useRef, useState } from 'react';
import { HiOutlineLocationMarker, HiAcademicCap, HiCode, HiSparkles, HiLightningBolt, HiClock } from 'react-icons/hi';
import { FaReact, FaNodeJs, FaPython } from 'react-icons/fa';
import { SiMongodb, SiTailwindcss, SiJavascript } from 'react-icons/si';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';

// Stagger variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 80, damping: 18 },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

// Tilt card component for interactive 3D effect
function TiltCard({ children, className, glowColor = 'rgba(124,108,240,0.15)' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  function handleMouse(e) {
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      variants={cardVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Animated counter component
function AnimatedCounter({ value, suffix = '', label }) {
  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
    >
      <motion.span
        className="text-4xl font-black text-white tabular-nums"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {value}{suffix}
      </motion.span>
      <p className="mt-1 text-xs font-medium uppercase tracking-widest text-gray-500">{label}</p>
    </motion.div>
  );
}

// Floating orbit tech icons
const orbitIcons = [
  { Icon: FaReact, color: '#61DAFB', size: 20, delay: 0 },
  { Icon: SiJavascript, color: '#F7DF1E', size: 18, delay: 1 },
  { Icon: FaNodeJs, color: '#339933', size: 20, delay: 2 },
  { Icon: SiMongodb, color: '#47A248', size: 18, delay: 3 },
  { Icon: SiTailwindcss, color: '#38B2AC', size: 18, delay: 4 },
  { Icon: FaPython, color: '#3776AB', size: 20, delay: 5 },
];

export default function About() {
  const [hoveredStat, setHoveredStat] = useState(null);

  return (
    <section id="about" className="py-28 relative overflow-hidden">
      {/* Premium Multi-Layered Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 h-[500px] w-[500px] rounded-full bg-accent/8 blur-[150px]" />
        <div className="absolute bottom-1/4 -right-32 h-[400px] w-[400px] rounded-full bg-purple-700/8 blur-[130px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-indigo-900/5 blur-[200px]" />
      </div>

      {/* Animated Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-accent/30"
            style={{
              left: `${15 + i * 15}%`,
              top: `${10 + (i * 17) % 80}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              x: [-10, 10, -10],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <Container className="relative z-10">
        <SectionHeading
          label="About"
          title="Who I Am"
          description="A passionate developer on a journey to build meaningful software."
        />

        {/* Bento Box Grid - Premium Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-5"
        >
          {/* ── Main Bio Card ── (Spans 8 columns) */}
          <TiltCard
            className="md:col-span-12 xl:col-span-8 group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-br from-surface-elevated/60 to-surface-elevated/20 p-8 sm:p-10 backdrop-blur-xl transition-all duration-500 hover:shadow-[0_20px_60px_rgba(124,108,240,0.12)] hover:border-white/15"
            glowColor="rgba(124,108,240,0.2)"
          >
            {/* Animated Corner Accent */}
            <div className="absolute top-0 right-0 h-40 w-40 overflow-hidden rounded-bl-full">
              <motion.div
                className="h-full w-full bg-gradient-to-bl from-accent/15 via-purple-500/10 to-transparent"
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            {/* Orbiting Tech Icons */}
            <div className="absolute top-6 right-6 h-24 w-24 hidden xl:block">
              {orbitIcons.map(({ Icon, color, size, delay }, i) => (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2"
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: delay * (20 / 6),
                  }}
                  style={{ transformOrigin: '0 0' }}
                >
                  <motion.div
                    style={{
                      x: 40 * Math.cos((i * 2 * Math.PI) / 6) - size / 2,
                      y: 40 * Math.sin((i * 2 * Math.PI) / 6) - size / 2,
                    }}
                    animate={{ rotate: -360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear', delay: delay * (20 / 6) }}
                  >
                    <Icon size={size} style={{ color }} className="opacity-40 drop-shadow-sm" />
                  </motion.div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUpVariants} className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 border border-accent/20">
                <HiSparkles className="text-accent-light" size={20} />
              </div>
              <h3 className="text-2xl font-bold text-white">My Journey</h3>
            </motion.div>

            <div className="space-y-4 relative">
              {/* Decorative timeline line */}
              <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-accent/30 via-accent/10 to-transparent hidden sm:block" />
              
              {profile.bio.map((paragraph, index) => (
                <motion.p
                  key={paragraph.slice(0, 30)}
                  variants={fadeUpVariants}
                  className="text-base leading-relaxed text-gray-400 sm:pl-6 relative"
                >
                  <span className="absolute left-0 top-2 h-2 w-2 rounded-full bg-accent/50 hidden sm:block" 
                    style={{ boxShadow: '0 0 8px rgba(124,108,240,0.4)' }}
                  />
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </TiltCard>

          {/* ── Stats Card ── (Spans 4 columns) */}
          <TiltCard
            className="md:col-span-12 xl:col-span-4 group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-br from-surface-elevated/60 to-surface-elevated/20 p-8 backdrop-blur-xl transition-all duration-500 hover:shadow-[0_20px_60px_rgba(124,108,240,0.12)] hover:border-white/15"
          >
            {/* Animated mesh background */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0 bg-grid-pattern" />
            </div>

            <div className="relative z-10 flex flex-col justify-between h-full gap-8">
              <motion.p variants={fadeUpVariants} className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-light">
                Quick Stats
              </motion.p>

              <div className="grid grid-cols-2 gap-6">
                <motion.div
                  variants={fadeUpVariants}
                  className="group/stat relative rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-center transition-all duration-300 hover:border-accent/20 hover:bg-accent/5"
                  onMouseEnter={() => setHoveredStat(0)}
                  onMouseLeave={() => setHoveredStat(null)}
                >
                  <motion.span
                    className="text-3xl font-black text-white block"
                    animate={hoveredStat === 0 ? { scale: [1, 1.15, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    4+
                  </motion.span>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-gray-500">Projects</p>
                </motion.div>

                <motion.div
                  variants={fadeUpVariants}
                  className="group/stat relative rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-center transition-all duration-300 hover:border-accent/20 hover:bg-accent/5"
                  onMouseEnter={() => setHoveredStat(1)}
                  onMouseLeave={() => setHoveredStat(null)}
                >
                  <motion.span
                    className="text-3xl font-black text-white block"
                    animate={hoveredStat === 1 ? { scale: [1, 1.15, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    9.66
                  </motion.span>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-gray-500">Top SGPA</p>
                </motion.div>

                <motion.div
                  variants={fadeUpVariants}
                  className="group/stat relative rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-center transition-all duration-300 hover:border-accent/20 hover:bg-accent/5"
                  onMouseEnter={() => setHoveredStat(2)}
                  onMouseLeave={() => setHoveredStat(null)}
                >
                  <motion.span
                    className="text-3xl font-black text-white block"
                    animate={hoveredStat === 2 ? { scale: [1, 1.15, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    6+
                  </motion.span>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-gray-500">Tech Stack</p>
                </motion.div>

                <motion.div
                  variants={fadeUpVariants}
                  className="group/stat relative rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-center transition-all duration-300 hover:border-accent/20 hover:bg-accent/5"
                  onMouseEnter={() => setHoveredStat(3)}
                  onMouseLeave={() => setHoveredStat(null)}
                >
                  <motion.span
                    className="text-3xl font-black text-white block"
                    animate={hoveredStat === 3 ? { scale: [1, 1.15, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    1st
                  </motion.span>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-gray-500">College Rank</p>
                </motion.div>
              </div>
            </div>
          </TiltCard>

          {/* ── Bottom Row: 4 Mini Cards ── */}
          
          {/* Status Card */}
          <TiltCard
            className="md:col-span-6 xl:col-span-3 group relative flex flex-col justify-center overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-br from-surface-elevated/60 to-surface-elevated/20 p-7 backdrop-blur-xl transition-all duration-500 hover:shadow-[0_20px_60px_rgba(34,197,94,0.12)] hover:border-emerald-500/20"
          >
            {/* Animated pulse ring */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-32 w-32 rounded-full border border-green-500/10"
              animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />

            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500 mb-4">Current Status</p>
            <div className="flex items-center gap-3">
              <div className="relative flex h-5 w-5 items-center justify-center">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.8)]"></span>
              </div>
              <h3 className="text-lg font-bold text-white leading-tight">
                Open to<br />Opportunities
              </h3>
            </div>
          </TiltCard>

          {/* Location Card */}
          <TiltCard
            className="md:col-span-6 xl:col-span-3 group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-br from-surface-elevated/60 to-surface-elevated/20 p-7 backdrop-blur-xl transition-all duration-500 hover:shadow-[0_20px_60px_rgba(124,108,240,0.12)] hover:border-white/15"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-light mb-4">Location</p>
            <div className="mt-auto flex items-end justify-between">
              <h3 className="text-xl font-bold text-white">{profile.location}</h3>
              <motion.div
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 border border-accent/20 text-accent-light"
                whileHover={{ scale: 1.15, rotate: 15 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <HiOutlineLocationMarker size={22} />
              </motion.div>
            </div>
          </TiltCard>

          {/* Education Card */}
          <TiltCard
            className="md:col-span-6 xl:col-span-3 group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-br from-surface-elevated/60 to-surface-elevated/20 p-7 backdrop-blur-xl transition-all duration-500 hover:shadow-[0_20px_60px_rgba(124,108,240,0.12)] hover:border-white/15"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-light mb-4">Education</p>
            <div className="mt-auto flex items-end justify-between gap-3">
              <h3 className="text-base font-bold text-white leading-snug">{profile.subtitle}</h3>
              <motion.div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-500/15 border border-purple-500/20 text-purple-400"
                whileHover={{ scale: 1.15, rotate: -15 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <HiAcademicCap size={22} />
              </motion.div>
            </div>
          </TiltCard>

          {/* Role Card */}
          <TiltCard
            className="md:col-span-6 xl:col-span-3 group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-br from-surface-elevated/60 to-surface-elevated/20 p-7 backdrop-blur-xl transition-all duration-500 hover:shadow-[0_20px_60px_rgba(124,108,240,0.12)] hover:border-white/15"
          >
            {/* Animated lightning bolt */}
            <motion.div
              className="absolute -top-2 -right-2 text-accent/10"
              animate={{ opacity: [0.1, 0.3, 0.1], rotate: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <HiLightningBolt size={60} />
            </motion.div>

            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-light mb-4">Role</p>
            <div className="mt-auto flex items-end justify-between gap-3">
              <h3 className="text-xl font-bold text-white">{profile.title}</h3>
              <motion.div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/15 border border-indigo-500/20 text-indigo-400"
                whileHover={{ scale: 1.15 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <HiCode size={22} />
              </motion.div>
            </div>
          </TiltCard>

        </motion.div>
      </Container>
    </section>
  );
}
