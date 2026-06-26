import { motion } from 'framer-motion';
import { HiArrowDown } from 'react-icons/hi';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { FaReact, FaNodeJs } from 'react-icons/fa';
import { SiTailwindcss } from 'react-icons/si';
import { FiArrowUpRight, FiDownload } from 'react-icons/fi';
import Button from '../components/Button';
import Container from '../components/Container';
import SocialLinks from '../components/SocialLinks';
import { profile } from '../data/profile';
import resumePdf from '../assets/PRACHI_PRAJAPATI_RESUME.pdf';

// Animation variants for staggered text reveal
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 10,
    },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-24 overflow-hidden"
    >
      {/* Premium Background: Moving Grid & Glowing Orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute -top-[20%] -left-[10%] h-[600px] w-[600px] rounded-full bg-accent/20 blur-[120px] mix-blend-screen" />
        <div className="absolute top-[20%] -right-[10%] h-[500px] w-[500px] rounded-full bg-purple-800/20 blur-[150px] mix-blend-screen" />
      </div>

      <Container className="relative z-10 w-full py-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-12">
          
          {/* Left Column: Staggered Text Animation */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full max-w-3xl lg:w-[55%]"
          >
            <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.05)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              {profile.subtitle}
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Hi, I&apos;m
              <br />
              <span className="animated-name inline-block mt-2">
                {profile.name}
              </span>
            </motion.h1>

            <motion.p variants={itemVariants} className="mt-6 text-xl font-medium text-gray-200 sm:text-2xl">
              {profile.title}
            </motion.p>

            <motion.p variants={itemVariants} className="mt-6 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
              {profile.tagline}
            </motion.p>

            <motion.div variants={itemVariants} className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(124,108,240,0.5)]"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full transition-transform duration-700 ease-out group-hover:translate-x-full" />
                View My Work
                <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <a
                href={resumePdf}
                download="PRACHI_PRAJAPATI_RESUME.pdf"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/10"
              >
                Download CV
                <FiDownload className="transition-transform group-hover:-translate-y-1" />
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-12 hidden lg:block">
              <SocialLinks className="gap-6 [&>a]:rounded-full [&>a]:border-white/10 [&>a]:bg-white/5 [&>a]:p-3.5 [&>a]:transition-all hover:[&>a]:bg-white/10 hover:[&>a]:scale-110" />
            </motion.div>
          </motion.div>

          {/* Right Column: Premium Lottie Container with Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="relative w-full lg:w-[45%] flex justify-center items-center mt-10 lg:mt-0"
          >
            {/* Floating Tech Badges */}
            <div className="absolute -left-6 top-10 z-20 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-surface-elevated/80 backdrop-blur-md shadow-xl animate-float-slow">
              <FaReact size={28} className="text-[#61DAFB]" />
            </div>
            
            <div className="absolute -right-4 top-1/4 z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-surface-elevated/80 backdrop-blur-md shadow-xl animate-float-fast">
              <SiTailwindcss size={24} className="text-[#38B2AC]" />
            </div>

            <div className="absolute bottom-10 left-10 z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-surface-elevated/80 backdrop-blur-md shadow-xl animate-float-medium">
              <FaNodeJs size={32} className="text-[#339933]" />
            </div>

            {/* Glassmorphic Pedestal for Lottie */}
            <div className="relative w-full max-w-[450px] aspect-square rounded-full border border-white/5 bg-gradient-to-b from-white/5 to-transparent backdrop-blur-sm p-8 shadow-[inset_0_0_60px_rgba(124,108,240,0.1)]">
              {/* Inner Glowing Core */}
              <div className="absolute inset-10 rounded-full bg-accent/10 blur-2xl" />
              
              <DotLottieReact
                src="https://lottie.host/83485976-2dd2-45e6-bbab-77bc6e045c6e/JuCt058Xob.lottie"
                loop
                autoplay
                className="relative z-10 w-full h-full object-contain drop-shadow-2xl scale-110"
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors lg:flex"
        >
          <span className="uppercase tracking-widest text-xs font-semibold">Scroll</span>
          <HiArrowDown size={20} className="animate-bounce" />
        </motion.a>
      </Container>
    </section>
  );
}